/**
 * L'API HTTP. Hono : un routeur typé, sans dépendance, qui parle `Request` /
 * `Response` comme le navigateur — les tests l'appellent par `app.request()`,
 * sans ouvrir de port.
 */

import type { DatabaseSync } from 'node:sqlite';
import { getConnInfo } from '@hono/node-server/conninfo';
import { Hono, type Context } from 'hono';
import { cors } from 'hono/cors';
import { API_PATHS, API_SERVICE, API_VERSION, type HealthResponse } from '../../shared/api.ts';
import { originAllowed, type ServerConfig } from './config.ts';
import { accountRoutes, sessionReader } from './accounts.ts';
import { dailyRoutes } from './daily.ts';
import { createMailer, type Mailer } from './mail.ts';
import { partyRoutes } from './parties.ts';
import { schemaVersion } from './db.ts';

export interface AppDeps {
  readonly config: ServerConfig;
  readonly db: DatabaseSync;
  /** L'horloge, en millisecondes : `performance.now` en vrai, une valeur figée en test. */
  readonly now?: () => number;
  /** L'horloge murale, en millisecondes depuis 1970 (sessions, limites de tentatives). */
  readonly clock?: () => number;
  /** L'IP du client, pour les limites de tentatives. */
  readonly clientIp?: (c: Context) => string;
  /** Une session de partie se ferme : ceux qui y jouent par le WebSocket l'apprennent. */
  readonly onPartyClosed?: (code: string) => void;
  /** L'envoi des e-mails ; par défaut, Brevo si `BREVO_API_KEY` est posée, sinon les journaux. */
  readonly mailer?: Mailer;
}

/**
 * L'IP vue par Node ; derrière le proxy (Traefik, sous Dokploy), la dernière de
 * `X-Forwarded-For` : celle que le proxy y ajoute. Les précédentes viennent du
 * client, qui les écrit comme il veut — les lire laisserait contourner les
 * limites par IP en changeant d'en-tête à chaque requête.
 */
function peerIp(c: Context): string {
  const forwarded = c.req.header('X-Forwarded-For')?.split(',').at(-1)?.trim();

  if (forwarded) return forwarded;
  try {
    return getConnInfo(c).remote.address ?? 'unknown';
  } catch {
    return 'unknown';
  }
}

export function createApp({ config, db, now = () => performance.now(), clock = Date.now, clientIp = peerIp, onPartyClosed, mailer = createMailer(config.mail) }: AppDeps): Hono {
  const startedAt = now();
  const app = new Hono();

  app.use(
    '*',
    cors({
      origin: (origin) => (originAllowed(config, origin) ? origin : null),
      allowHeaders: ['Authorization', 'Content-Type'],
      allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      maxAge: 600,
    }),
  );

  // La sonde du jeu et celle du conteneur : la base doit répondre, sinon 503.
  app.get(API_PATHS.health, (c) => {
    let schema: number;

    try {
      schema = schemaVersion(db);
    } catch {
      return c.json({ ok: false, service: API_SERVICE }, 503);
    }

    const body: HealthResponse = {
      ok: true,
      service: API_SERVICE,
      api: API_VERSION,
      schema,
      uptime: Math.floor((now() - startedAt) / 1000),
    };

    c.header('Cache-Control', 'no-store');

    return c.json(body);
  });

  app.route('/', accountRoutes({ db, clock, clientIp, mailer, publicUrl: config.mail.publicUrl }));
  app.route('/', dailyRoutes({ db, clock, userOf: sessionReader(db, clock) }));
  app.route('/', partyRoutes({ db, clock, clientIp, userOf: sessionReader(db, clock), ttlMs: config.inviteTtlMs, ...(onPartyClosed && { onClosed: onPartyClosed }) }));

  app.notFound((c) => c.json({ ok: false, error: 'notFound' }, 404));
  app.onError((error, c) => {
    console.error(error);

    return c.json({ ok: false, error: 'internal' }, 500);
  });

  return app;
}
