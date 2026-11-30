export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export interface Donor {
  id: number;
  name: string;
  bloodGroup: BloodGroup;
  phone: string;
  city: string;
  lastDonated?: string;
  email?: string;
}

const validGroups: string[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function isBloodGroup(value: string): value is BloodGroup {
  return validGroups.includes(value);
}


export function isNewDonorInput(value: unknown): value is Omit<Donor, "id"> {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  if (typeof v.name !== "string" || v.name.trim() === "") return false;
  if (typeof v.bloodGroup !== "string" || !isBloodGroup(v.bloodGroup)) return false;
  if (typeof v.phone !== "string" || v.phone.trim() === "") return false;
  if (typeof v.city !== "string" || v.city.trim() === "") return false;
  if (v.email !== undefined && typeof v.email !== "string") return false;
  return true;
}

export const canDonateTo: Record<BloodGroup, BloodGroup[]> = {
  "O-":  ["O-"],
  "O+":  ["O-", "O+"],
  "A-":  ["O-", "A-"],
  "A+":  ["O-", "O+", "A-", "A+"],
  "B-":  ["O-", "B-"],
  "B+":  ["O-", "O+", "B-", "B+"],
  "AB-": ["O-", "A-", "B-", "AB-"],
  "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
};

