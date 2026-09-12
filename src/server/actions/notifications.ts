'use server'; import { requireUser } from '@/lib/auth-guards'; import { db } from '@/lib/db'; import { revalidatePath } from 'next/cache';
export async function markAllRead(){const u=await requireUser();await db.notification.updateMany({where:{userId:u.id,readAt:null},data:{readAt:new Date()}});revalidatePath('/dashboard/notifications')}
