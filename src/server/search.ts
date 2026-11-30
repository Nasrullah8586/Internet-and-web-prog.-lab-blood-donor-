import type { BloodGroup, Donor } from "../shared/types";

export function findByBloodGroup(list: Donor[], group: BloodGroup, city?: string): Donor[] {
  return list.filter((d) => {
    if (d.bloodGroup !== group) return false;
    if (city && d.city.toLowerCase() !== city.toLowerCase()) return false;
    return true;
  });
}
