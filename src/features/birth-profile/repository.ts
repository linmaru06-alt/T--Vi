import type { SupabaseClient } from "@supabase/supabase-js";
import type { NormalizedBirthProfileInput, BirthProfileRecord } from "./schemas";

type BirthProfileRow = {
  id: string;
  owner_id: string;
  chart_name: string;
  relation: NormalizedBirthProfileInput["relation"];
  birth_date: string;
  calendar_type: NormalizedBirthProfileInput["calendarType"];
  birth_time: string | null;
  birth_time_accuracy: NormalizedBirthProfileInput["timeAccuracy"];
  gender: NormalizedBirthProfileInput["gender"];
  birth_place: string;
  timezone: string;
  created_at: string;
  updated_at: string;
};

const columns = "id, owner_id, chart_name, relation, birth_date, calendar_type, birth_time, birth_time_accuracy, gender, birth_place, timezone, created_at, updated_at";

function toRecord(row: BirthProfileRow): BirthProfileRecord {
  return {
    schemaVersion: 1,
    id: row.id,
    ownerId: row.owner_id,
    displayName: row.chart_name,
    relation: row.relation,
    birthDate: row.birth_date,
    calendarType: row.calendar_type,
    birthTime: row.birth_time?.slice(0, 5) ?? "",
    timeAccuracy: row.birth_time_accuracy,
    gender: row.gender,
    birthPlace: row.birth_place,
    timezone: row.timezone,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function insertBirthProfile(client: SupabaseClient, ownerId: string, input: NormalizedBirthProfileInput) {
  const { data, error } = await client
    .from("birth_profiles")
    .insert({
      owner_id: ownerId,
      chart_name: input.displayName,
      relation: input.relation,
      birth_date: input.birthDate,
      calendar_type: input.calendarType,
      birth_time: input.birthTime || null,
      birth_time_accuracy: input.timeAccuracy,
      gender: input.gender,
      birth_place: input.birthPlace,
      timezone: input.timezone,
    })
    .select(columns)
    .single();

  if (error) throw error;
  return toRecord(data as BirthProfileRow);
}

export async function findBirthProfiles(client: SupabaseClient, ownerId: string) {
  const { data, error } = await client
    .from("birth_profiles")
    .select(columns)
    .eq("owner_id", ownerId)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return (data as BirthProfileRow[]).map(toRecord);
}

export async function removeBirthProfile(client: SupabaseClient, ownerId: string, profileId: string) {
  const { error } = await client
    .from("birth_profiles")
    .delete()
    .eq("id", profileId)
    .eq("owner_id", ownerId);
  if (error) throw error;
}
