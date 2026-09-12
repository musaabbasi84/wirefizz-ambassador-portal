import { db } from "@/lib/db";
import { NotificationType } from "@prisma/client";
export async function audit(userId:string|undefined, action:string, entity:string, entityId?:string, metadata?:Record<string,unknown>) { await db.auditLog.create({data:{userId,action,entity,entityId,metadata}}); }
export async function notify(userId:string,type:NotificationType,title:string,message:string,href?:string){ await db.notification.create({data:{userId,type,title,message,href}}); }
export async function settingNumber(key:string,fallback:number){ const row=await db.systemSetting.findUnique({where:{key}}); const v=row?.value; return typeof v==='number'?v:fallback; }
