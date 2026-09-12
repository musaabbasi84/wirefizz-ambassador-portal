'use client';
export default function Error({reset}:{reset:()=>void}){return <div className="panel p-8"><h2 className="text-xl font-black">Something went wrong.</h2><p className="mt-2 text-zinc-500">Please try again.</p><button onClick={reset} className="btn-primary mt-4">Try again</button></div>}
