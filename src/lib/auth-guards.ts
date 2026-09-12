import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
export async function requireUser() { const session=await auth(); if (!session?.user) redirect('/login'); return session.user; }
export async function requireRole(roles: Role[]) { const user=await requireUser(); if (!roles.includes(user.role)) redirect(user.role==='CAMPUS_AMBASSADOR'?'/dashboard':'/admin'); return user; }
