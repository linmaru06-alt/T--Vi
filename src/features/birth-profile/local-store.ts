import type { BirthInput } from "@/lib/types";

export type LocalBirthProfile = BirthInput & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

const collectionKey = "an-tam.birth-profiles";
const activeKey = "an-tam.active-birth-profile";

export function readLocalBirthProfiles(): LocalBirthProfile[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(collectionKey) ?? "[]") as unknown;
    return Array.isArray(value) ? value as LocalBirthProfile[] : [];
  } catch {
    return [];
  }
}

export function saveLocalBirthProfile(input: BirthInput): LocalBirthProfile {
  const now = new Date().toISOString();
  const profile: LocalBirthProfile = { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
  localStorage.setItem(collectionKey, JSON.stringify([profile, ...readLocalBirthProfiles()]));
  setActiveBirthProfile(profile);
  return profile;
}

export function removeLocalBirthProfile(id: string) {
  localStorage.setItem(collectionKey, JSON.stringify(readLocalBirthProfiles().filter((profile) => profile.id !== id)));
}

export function setActiveBirthProfile(profile: BirthInput & { id?: string }) {
  localStorage.setItem(activeKey, JSON.stringify(profile));
}

export function readActiveBirthProfile(): (BirthInput & { id?: string }) | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(activeKey) ?? "null") as (BirthInput & { id?: string }) | null;
  } catch {
    return null;
  }
}
