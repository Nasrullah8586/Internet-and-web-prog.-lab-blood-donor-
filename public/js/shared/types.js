const validGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
export function isBloodGroup(value) {
    return validGroups.includes(value);
}
export function isNewDonorInput(value) {
    if (typeof value !== "object" || value === null)
        return false;
    const v = value;
    if (typeof v.name !== "string" || v.name.trim() === "")
        return false;
    if (typeof v.bloodGroup !== "string" || !isBloodGroup(v.bloodGroup))
        return false;
    if (typeof v.phone !== "string" || v.phone.trim() === "")
        return false;
    if (typeof v.city !== "string" || v.city.trim() === "")
        return false;
    if (v.email !== undefined && typeof v.email !== "string")
        return false;
    return true;
}
export const canDonateTo = {
    "O-": ["O-"],
    "O+": ["O-", "O+"],
    "A-": ["O-", "A-"],
    "A+": ["O-", "O+", "A-", "A+"],
    "B-": ["O-", "B-"],
    "B+": ["O-", "O+", "B-", "B+"],
    "AB-": ["O-", "A-", "B-", "AB-"],
    "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
};
