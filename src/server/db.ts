import * as path from "path";
import sqlite3 from "sqlite3";
import type { Donor } from "../shared/types";

const dbPath = path.join(process.cwd(), "data", "donors.db");

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS donors (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      bloodGroup TEXT NOT NULL,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      email TEXT
    )
  `);
});

export function loadDonorsAsync(): Promise<Donor[]> {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM donors", (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Donor[]);
    });
  });
}

export function insertDonor(donor: Omit<Donor, "id">): Promise<Donor> {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO donors (name, bloodGroup, phone, city, email) VALUES (?, ?, ?, ?, ?)",
      [donor.name, donor.bloodGroup, donor.phone, donor.city, donor.email ?? null],
      function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...donor });
        }
      }
    );
  });
}