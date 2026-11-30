import type { Donor } from "../shared/types";

const groupSelect = document.querySelector<HTMLSelectElement>("#group")!;
const cityInput = document.querySelector<HTMLInputElement>("#city")!;
const searchButton = document.querySelector<HTMLButtonElement>("#search")!;
const resultsBox = document.querySelector<HTMLDivElement>("#results")!;

const donateGroup = document.querySelector<HTMLSelectElement>("#donateGroup")!;
const donateSearch = document.querySelector<HTMLButtonElement>("#donateSearch")!;

const addForm = document.querySelector<HTMLFormElement>("#addForm")!;
const newName = document.querySelector<HTMLInputElement>("#newName")!;
const newGroup = document.querySelector<HTMLSelectElement>("#newGroup")!;
const newPhone = document.querySelector<HTMLInputElement>("#newPhone")!;
const newCity = document.querySelector<HTMLInputElement>("#newCity")!;
const newEmail = document.querySelector<HTMLInputElement>("#newEmail")!;

async function fetchDonors(group: string, city: string): Promise<Donor[]> {
  const params = new URLSearchParams();
  if (group) params.set("group", group);
  if (city) params.set("city", city);
  const qs = params.toString();
  const url = qs ? `/api/donors?${qs}` : `/api/donors`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Search failed");
  }
  return response.json();
}

async function fetchDonorsWhoCanDonateTo(group: string): Promise<Donor[]> {
  const response = await fetch(
    `/api/donors/canDonateTo?group=${encodeURIComponent(group)}`
  );
  if (!response.ok) {
    throw new Error("Search failed");
  }
  return response.json();
}

function showDonors(donors: Donor[]): void {
  resultsBox.textContent = "";

  if (donors.length === 0) {
    resultsBox.textContent = "No donors found.";
    return;
  }

  for (const donor of donors) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("div");
    title.textContent = `${donor.name} `;

    const badge = document.createElement("span");
    badge.className = "group";
    badge.textContent = donor.bloodGroup;
    title.appendChild(badge);

    const details = document.createElement("div");
    details.textContent = `${donor.city} | ${donor.phone}`;

    const emailLine = document.createElement("div");
    emailLine.textContent = donor.email ?? "";

    card.appendChild(title);
    card.appendChild(details);
    if (donor.email) card.appendChild(emailLine);
    resultsBox.appendChild(card);
  }
}

async function addDonor(): Promise<void> {
  const payload = {
    name: newName.value.trim(),
    bloodGroup: newGroup.value,
    phone: newPhone.value.trim(),
    city: newCity.value.trim(),
    ...(newEmail.value.trim() ? { email: newEmail.value.trim() } : {}),
  };

  const response = await fetch("/api/donors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || "Could not add donor");
  }
}

searchButton.addEventListener("click", async () => {
  try {
    const donors = await fetchDonors(groupSelect.value, cityInput.value.trim());
    showDonors(donors);
  } catch (error) {
    resultsBox.textContent = "Something went wrong. Please try again.";
  }
});

donateSearch.addEventListener("click", async () => {
  try {
    const donors = await fetchDonorsWhoCanDonateTo(donateGroup.value);
    showDonors(donors);
  } catch (error) {
    resultsBox.textContent = "Something went wrong. Please try again.";
  }
});

addForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await addDonor();
    addForm.reset();
    const donors = await fetchDonors(groupSelect.value, cityInput.value.trim());
    showDonors(donors);
  } catch (error) {
    resultsBox.textContent = error instanceof Error ? error.message : "Could not add donor";
  }
});