const groupSelect = document.querySelector("#group");
const cityInput = document.querySelector("#city");
const searchButton = document.querySelector("#search");
const resultsBox = document.querySelector("#results");
const donateGroup = document.querySelector("#donateGroup");
const donateSearch = document.querySelector("#donateSearch");
const addForm = document.querySelector("#addForm");
const newName = document.querySelector("#newName");
const newGroup = document.querySelector("#newGroup");
const newPhone = document.querySelector("#newPhone");
const newCity = document.querySelector("#newCity");
const newEmail = document.querySelector("#newEmail");
async function fetchDonors(group, city) {
    const params = new URLSearchParams();
    if (group)
        params.set("group", group);
    if (city)
        params.set("city", city);
    const qs = params.toString();
    const url = qs ? `/api/donors?${qs}` : `/api/donors`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Search failed");
    }
    return response.json();
}
async function fetchDonorsWhoCanDonateTo(group) {
    const response = await fetch(`/api/donors/canDonateTo?group=${encodeURIComponent(group)}`);
    if (!response.ok) {
        throw new Error("Search failed");
    }
    return response.json();
}
function showDonors(donors) {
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
        if (donor.email)
            card.appendChild(emailLine);
        resultsBox.appendChild(card);
    }
}
async function addDonor() {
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
    }
    catch (error) {
        resultsBox.textContent = "Something went wrong. Please try again.";
    }
});
donateSearch.addEventListener("click", async () => {
    try {
        const donors = await fetchDonorsWhoCanDonateTo(donateGroup.value);
        showDonors(donors);
    }
    catch (error) {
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
    }
    catch (error) {
        resultsBox.textContent = error instanceof Error ? error.message : "Could not add donor";
    }
});
export {};
