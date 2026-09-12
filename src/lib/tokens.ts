import crypto from "crypto";
export function makeToken() { const token=crypto.randomBytes(32).toString('hex'); return { token, hash: crypto.createHash('sha256').update(token).digest('hex') }; }
export function hashToken(token:string) { return crypto.createHash('sha256').update(token).digest('hex'); }
