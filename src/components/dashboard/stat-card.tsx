import { Card } from '@/components/ui/card';
export function StatCard({label,value,accent=false}:{label:string;value:string|number;accent?:boolean}){return <Card><p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</p><p className={`mt-3 text-2xl font-black ${accent?'text-lime':'text-white'}`}>{value}</p></Card>}
