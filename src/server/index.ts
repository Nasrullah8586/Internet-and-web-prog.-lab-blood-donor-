import express from "express";
import { loadDonorsAsync, insertDonor } from "./db";
import { findByBloodGroup } from "./search";
import { isBloodGroup, isNewDonorInput, canDonateTo } from "../shared/types";
import type { BloodGroup } from "../shared/types";

const app = express();

app.use(express.static("public"));
app.use(express.json());

app.get("/api/donors", async (req, res) => {
  const group = req.query.group;
  const city = req.query.city;
  let donors = await loadDonorsAsync();

  if (typeof group === "string" && group !== "") {
    if (!isBloodGroup(group)) {
      res.status(400).json({ error: "Invalid blood group" });
      return;
    }
    donors = findByBloodGroup(
      donors,
      group,
      typeof city === "string" ? city : undefined
    );
  } else if (typeof city === "string" && city !== "") {
    donors = donors.filter(
      (d) => d.city.toLowerCase() === city.toLowerCase()
    );
  }

  res.json(donors);
});

app.get("/api/donors/canDonateTo", async (req, res) => {
  const group = req.query.group;
  if (typeof group !== "string" || !isBloodGroup(group)) {
    res.status(400).json({ error: "Invalid blood group" });
    return;
  }

  const acceptableGroups: BloodGroup[] = canDonateTo[group];
  const donors = (await loadDonorsAsync()).filter((d) =>
    acceptableGroups.includes(d.bloodGroup)
  );

  res.json(donors);
});

app.post("/api/donors", async (req, res) => {
  const body = req.body;
  if (!isNewDonorInput(body)) {
    res.status(400).json({ error: "Invalid donor data" });
    return;
  }

  try {
    const newDonor = await insertDonor({
      name: body.name.trim(),
      bloodGroup: body.bloodGroup,
      phone: body.phone.trim(),
      city: body.city.trim(),
      ...(body.email ? { email: body.email.trim() } : {}),
    });
    res.status(201).json(newDonor);
  } catch (err) {
    res.status(500).json({ error: "Could not save donor" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});