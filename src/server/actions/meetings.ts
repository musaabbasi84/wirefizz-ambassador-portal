'use server';
import { requireRole } from '@/lib/auth-guards';
import { Role, NotificationType } from '@prisma/client';
import { db } from '@/lib/db';
import { audit, notify } from '@/server/services/core';
import { revalidatePath } from 'next/cache';

export async function scheduleMeetingAction(formData: FormData) {
  const user = await requireRole([Role.ADMIN, Role.SALES]);
  const leadId = String(formData.get('leadId'));
  const title = String(formData.get('title') || '').trim();
  const startsAt = new Date(String(formData.get('startsAt')));
  const duration = Math.max(10, Number(formData.get('duration') || 30));
  const meetingUrl = String(formData.get('meetingUrl') || '').trim() || undefined;
  const notes = String(formData.get('notes') || '').trim() || undefined;
  const lead = await db.lead.findUniqueOrThrow({ where: { id: leadId } });
  if (user.role === Role.SALES && lead.assignedToId !== user.id) throw new Error('Forbidden');
  if (!title || Number.isNaN(startsAt.getTime())) throw new Error('Invalid meeting details');
  const endsAt = new Date(startsAt.getTime() + duration * 60_000);
  await db.$transaction(async (tx) => {
    await tx.meeting.create({ data: { leadId, clientId: lead.clientId, createdById: user.id, title, startsAt, endsAt, meetingUrl, notes } });
    if (lead.status !== 'MEETING_SCHEDULED') {
      await tx.lead.update({ where: { id: leadId }, data: { status: 'MEETING_SCHEDULED' } });
      await tx.leadStatusHistory.create({ data: { leadId, previousStatus: lead.status, newStatus: 'MEETING_SCHEDULED', changedById: user.id, note: 'Meeting scheduled' } });
    }
  });
  await notify(lead.ambassadorId, NotificationType.MEETING_SCHEDULED, 'Meeting scheduled', `${title} has been scheduled for your lead.`, `/dashboard/leads/${leadId}`);
  await audit(user.id, 'MEETING_SCHEDULED', 'Lead', leadId, { title, startsAt: startsAt.toISOString(), duration });
  revalidatePath(`/admin/leads/${leadId}`);
}
