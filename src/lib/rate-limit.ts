const buckets = new Map<string,{count:number;reset:number}>();
export function rateLimit(key:string) { const now=Date.now(), max=Number(process.env.RATE_LIMIT_MAX||30), win=Number(process.env.RATE_LIMIT_WINDOW_MS||60000); const b=buckets.get(key); if(!b||b.reset<now){ buckets.set(key,{count:1,reset:now+win}); return true;} if(b.count>=max) return false; b.count++; return true; }
