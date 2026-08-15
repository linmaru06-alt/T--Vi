"use server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import { findBirthProfiles, insertBirthProfile, removeBirthProfile } from "./repository";
import {
  birthProfileIdSchema,
  birthProfileSchema,
  type BirthProfileActionState,
} from "./schemas";

const authRequired: BirthProfileActionState = {
  status: "error",
  message: "Bạn cần đăng nhập để lưu thông tin sinh.",
};

async function authenticatedClient() {
  const client = await createSupabaseServerClient();
  if (!client) return null;
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return null;
  return { client, user };
}

export async function createBirthProfileAction(
  _state: BirthProfileActionState,
  formData: FormData,
): Promise<BirthProfileActionState> {
  const parsed = birthProfileSchema.safeParse({
    schemaVersion: 1,
    displayName: formData.get("displayName"),
    relation: formData.get("relation"),
    birthDate: formData.get("birthDate"),
    calendarType: formData.get("calendarType"),
    birthTime: formData.get("birthTime") ?? "",
    timeAccuracy: formData.get("timeAccuracy"),
    gender: formData.get("gender"),
    birthPlace: formData.get("birthPlace"),
    timezone: formData.get("timezone"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Vui lòng kiểm tra lại thông tin sinh.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const auth = await authenticatedClient();
  if (!auth) return authRequired;

  try {
    const profile = await insertBirthProfile(auth.client, auth.user.id, parsed.data);
    return { status: "success", message: "Đã lưu thông tin sinh.", profileId: profile.id };
  } catch {
    return { status: "error", message: "Chưa thể lưu thông tin sinh. Vui lòng thử lại." };
  }
}

export async function listMyBirthProfiles() {
  const auth = await authenticatedClient();
  if (!auth) return [];
  return findBirthProfiles(auth.client, auth.user.id);
}

export async function deleteBirthProfileAction(profileId: string): Promise<BirthProfileActionState> {
  const parsedId = birthProfileIdSchema.safeParse(profileId);
  if (!parsedId.success) return { status: "error", message: parsedId.error.issues[0]?.message };
  const auth = await authenticatedClient();
  if (!auth) return authRequired;

  try {
    await removeBirthProfile(auth.client, auth.user.id, parsedId.data);
    return { status: "success", message: "Đã xóa thông tin sinh." };
  } catch {
    return { status: "error", message: "Chưa thể xóa thông tin sinh." };
  }
}
