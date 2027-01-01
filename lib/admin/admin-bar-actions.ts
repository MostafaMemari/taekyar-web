"use server";

import { getSession } from "@/lib/auth/auth";
import { resolveAdminBarEditContext, type AdminBarEdit } from "./admin-bar-context";

export interface AdminBarState {
  username: string;
  edit: AdminBarEdit | null;
}

export async function getAdminBarState(pathname: string): Promise<AdminBarState | null> {
  const session = await getSession();
  if (!session) return null;

  return {
    username: session.username,
    edit: await resolveAdminBarEditContext(pathname),
  };
}
