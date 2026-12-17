import { afterEach, describe, expect, it } from "vitest";
import { assertDatabaseReadyForMode, getServerEnv } from "../env";
import { hasPermission, isRoleAtLeast } from "../security/rbac";

describe("M15 Infrastructure, Data Modes & RBAC", () => {
  const origMode = process.env.MUSEUM_DATA_MODE;
  const origUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const origKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const origDb = process.env.DATABASE_URL;

  afterEach(() => {
    if (origMode === undefined) delete process.env.MUSEUM_DATA_MODE;
    else process.env.MUSEUM_DATA_MODE = origMode;
    if (origUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    else process.env.NEXT_PUBLIC_SUPABASE_URL = origUrl;
    if (origKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = origKey;
    if (origDb === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = origDb;
  });

  it("fails closed when MUSEUM_DATA_MODE=production_db without database credentials", () => {
    process.env.MUSEUM_DATA_MODE = "production_db";
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.DATABASE_URL;

    expect(getServerEnv().MUSEUM_DATA_MODE).toBe("production_db");
    const status = assertDatabaseReadyForMode();
    expect(status.ok).toBe(false);
  });

  it("enforces RBAC role hierarchy and permissions", () => {
    expect(hasPermission("VISITOR", "catalog:read")).toBe(true);
    expect(hasPermission("VISITOR", "submission:review")).toBe(false);
    expect(hasPermission("CONTRIBUTOR", "submission:edit_own_pending")).toBe(true);
    expect(hasPermission("CONTRIBUTOR", "media:approve")).toBe(false);
    expect(hasPermission("EDITOR", "claim:verify")).toBe(true);
    expect(hasPermission("EDITOR", "users:manage_roles")).toBe(false);
    expect(hasPermission("ADMIN", "users:manage_roles")).toBe(true);
    expect(isRoleAtLeast("EDITOR", "CONTRIBUTOR")).toBe(true);
    expect(isRoleAtLeast("VISITOR", "EDITOR")).toBe(false);
  });
});
