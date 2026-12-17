export type MuseumRole = "VISITOR" | "CONTRIBUTOR" | "EDITOR" | "ADMIN";

export type MuseumPermission =
  | "catalog:read"
  | "submission:create"
  | "submission:edit_own_pending"
  | "submission:review"
  | "claim:verify"
  | "media:approve"
  | "users:manage_roles"
  | "audit:read";

const ROLE_ORDER: Record<MuseumRole, number> = {
  VISITOR: 0,
  CONTRIBUTOR: 1,
  EDITOR: 2,
  ADMIN: 3,
};

const ROLE_PERMISSIONS: Record<MuseumRole, ReadonlySet<MuseumPermission>> = {
  VISITOR: new Set(["catalog:read", "submission:create"]),
  CONTRIBUTOR: new Set([
    "catalog:read",
    "submission:create",
    "submission:edit_own_pending",
  ]),
  EDITOR: new Set([
    "catalog:read",
    "submission:create",
    "submission:edit_own_pending",
    "submission:review",
    "claim:verify",
    "media:approve",
  ]),
  ADMIN: new Set([
    "catalog:read",
    "submission:create",
    "submission:edit_own_pending",
    "submission:review",
    "claim:verify",
    "media:approve",
    "users:manage_roles",
    "audit:read",
  ]),
};

export function hasPermission(
  role: MuseumRole,
  permission: MuseumPermission
): boolean {
  return ROLE_PERMISSIONS[role].has(permission);
}

export function isRoleAtLeast(
  role: MuseumRole,
  minimumRole: MuseumRole
): boolean {
  return ROLE_ORDER[role] >= ROLE_ORDER[minimumRole];
}
