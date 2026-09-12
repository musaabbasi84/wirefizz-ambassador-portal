import { redirect } from 'next/navigation'; import { auth } from '@/auth';
export default async function Home(){const s=await auth(); if(!s?.user) redirect('/login'); redirect(s.user.role==='CAMPUS_AMBASSADOR'?'/dashboard':'/admin')}
