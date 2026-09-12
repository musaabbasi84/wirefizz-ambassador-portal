import { Role } from "@prisma/client";
export const adminRoles: Role[] = [Role.ADMIN];
export const teamRoles: Role[] = [Role.ADMIN, Role.SALES];
export function canManageLeads(role: Role) { return teamRoles.includes(role); }
