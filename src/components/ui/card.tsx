import { cn } from '@/lib/utils'; import type { HTMLAttributes } from 'react';
export function Card({className,...p}:HTMLAttributes<HTMLDivElement>){return <div className={cn('panel p-5',className)} {...p}/>}
