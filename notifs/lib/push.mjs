// Le « web push » des notifications du voyage, écrit avec node:crypto, sans bibliothèque.
// Repris tel quel de Bourse (~/dev/bourse/lib/alertes.mjs), qui l'envoie à l'iPhone de Victor depuis le
// 26/11/2026 : signature VAPID (RFC 8292), chiffrement « aes128gcm » (RFC 8291 et 8188), envoi en POST.

import {
  createCipheriv, createECDH, createPrivateKey, generateKeyPairSync, hkdfSync, randomBytes, sign,
} from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export const b64u = (octets) => Buffer.from(octets).toString('base64url');
export const deB64u = (texte) => Buffer.from(String(texte), 'base64url');

// On n'envoie qu'aux services de notification connus : sinon, un abonnement inventé pourrait faire
// appeler par ce serveur n'importe quelle adresse.
const SERVICES = [
  /(^|\.)push\.apple\.com$/,
  /^fcm\.googleapis\.com$/,
  /^updates\.push\.services\.mozilla\.com$/,
  /\.notify\.windows\.com$/,
];

// Pour les essais automatiques seulement : un faux service local (NOTIFS_SERVICE_ESSAI=http://127.0.0.1:port).
// Absent en ligne : rien d'autre que les vrais services n'est accepté.
const ESSAI = process.env.NOTIFS_SERVICE_ESSAI || '';

export function abonnementValide(a) {
  if (!a || typeof a !== 'object' || typeof a.endpoint !== 'string' || a.endpoint.length > 1000) return false;
  let u;
  try {
    u = new URL(a.endpoint);
  } catch {
    return false;
  }
  const essai = ESSAI && u.origin === ESSAI;
  if (!essai && (u.protocol !== 'https:' || !SERVICES.some((r) => r.test(u.hostname)))) return false;
  const publique = deB64u(a.keys?.p256dh || '');
  const secret = deB64u(a.keys?.auth || '');
  return publique.length === 65 && publique[0] === 4 && secret.length === 16;
}

// ---------------------------------------------------------------- les clés VAPID
// Fabriquées une seule fois, gardées avec les données, jamais dans git. Les changer couperait tous
// les abonnements : chaque téléphone a retenu la clé publique au moment de s'abonner.
export async function clesVapid(dossier) {
  const fichier = join(dossier, 'cles-vapid.json');
  let jwk;
  try {
    jwk = JSON.parse(await readFile(fichier, 'utf8'));
  } catch {
    const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    jwk = privateKey.export({ format: 'jwk' });
    await mkdir(dossier, { recursive: true });
    await writeFile(fichier, `${JSON.stringify(jwk)}\n`, { mode: 0o600 });
  }
  const privee = createPrivateKey({ key: jwk, format: 'jwk' });
  const publique = b64u(Buffer.concat([Buffer.from([4]), deB64u(jwk.x), deB64u(jwk.y)]));
  return { privee, publique };
}

// Le jeton : valable 12 h. Apple REFUSE un « sub » qui n'est pas une vraie adresse (403 BadJwtToken,
// mesuré par Afterz le 12/09/2026 avec « mailto:contact@localhost ») : on signe avec l'adresse du site.
export function jetonVapid(endpoint, cles, sujet, maintenant = Date.now()) {
  const entete = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const corps = b64u(JSON.stringify({
    aud: new URL(endpoint).origin,
    exp: Math.floor(maintenant / 1000) + 12 * 3600,
    sub: sujet,
  }));
  const signature = sign('sha256', Buffer.from(`${entete}.${corps}`), { key: cles.privee, dsaEncoding: 'ieee-p1363' });
  return `vapid t=${entete}.${corps}.${b64u(signature)}, k=${cles.publique}`;
}

// ---------------------------------------------------------------- le chiffrement
// Un seul « record » : le message (au plus ~3 Ko) + l'octet 0x02 qui marque le dernier record.
const TAILLE_RECORD = 4096;

export function chiffrer(texte, abonnement, { sel = randomBytes(16), serveur = null } = {}) {
  const message = Buffer.from(texte, 'utf8');
  if (message.length > 3000) throw new Error('message trop long pour une notification');
  const publiqueTel = deB64u(abonnement.keys.p256dh);
  const secretTel = deB64u(abonnement.keys.auth);
  const ecdh = serveur || createECDH('prime256v1');
  if (!serveur) ecdh.generateKeys();
  const publiqueServeur = ecdh.getPublicKey();
  const partage = ecdh.computeSecret(publiqueTel);
  const infoCle = Buffer.concat([Buffer.from('WebPush: info\0'), publiqueTel, publiqueServeur]);
  const ikm = Buffer.from(hkdfSync('sha256', partage, secretTel, infoCle, 32));
  const cle = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: nonce\0'), 12));
  const c = createCipheriv('aes-128-gcm', cle, nonce);
  const chiffre = Buffer.concat([c.update(Buffer.concat([message, Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const entete = Buffer.alloc(21);
  sel.copy(entete, 0);
  entete.writeUInt32BE(TAILLE_RECORD, 16);
  entete.writeUInt8(publiqueServeur.length, 20);
  return Buffer.concat([entete, publiqueServeur, chiffre]);
}

// ---------------------------------------------------------------- l'envoi
// Réponse du service : 201 = accepté ; 404 ou 410 = l'abonnement n'existe plus (notifications coupées,
// app retirée de l'écran d'accueil) : il faut l'oublier.
export async function envoyer(abonnement, texte, cles, { sujet, ttl = 6 * 3600, urgence = 'normal' } = {}) {
  const r = await fetch(abonnement.endpoint, {
    method: 'POST',
    headers: {
      Authorization: jetonVapid(abonnement.endpoint, cles, sujet),
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: String(ttl),
      Urgency: urgence,
    },
    body: chiffrer(texte, abonnement),
    signal: AbortSignal.timeout(10000),
  });
  if (r.status >= 400) {
    const detail = (await r.text().catch(() => '')).slice(0, 120);
    return { statut: r.status, detail };
  }
  return { statut: r.status };
}

export const abonnementMort = (statut) => statut === 404 || statut === 410;

// ---------------------------------------------------------------- les fichiers de données
// Écriture en deux temps (fichier temporaire puis renommage) : un arrêt au mauvais moment ne laisse
// jamais un fichier à moitié écrit.
export async function lireJson(dossier, nom, defaut) {
  try {
    return JSON.parse(await readFile(join(dossier, nom), 'utf8'));
  } catch {
    return defaut;
  }
}

export async function ecrireJson(dossier, nom, valeur) {
  await mkdir(dossier, { recursive: true });
  const temporaire = join(dossier, `.${nom}.${process.pid}.tmp`);
  await writeFile(temporaire, `${JSON.stringify(valeur, null, 1)}\n`, { mode: 0o600 });
  await rename(temporaire, join(dossier, nom));
}
