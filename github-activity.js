#!/usr/bin/env node
import fetch from "node-fetch";

// ===== 1️⃣ Read CLI args =====
const username = process.argv[2];        // GitHub username
const perPage = process.argv[3] || 10;   // Number of events to fetch
const token = process.env.GITHUB_TOKEN;  // GitHub token from env variable

if (!username) {
  console.error("❌ Please provide a GitHub username");
  console.error("👉 Example: node github-activity.js octocat 5");
  process.exit(1);
}

// ===== 2️⃣ Setup Headers =====
const headers = token ? { Authorization: `token ${token}` } : {};
const url = `https://api.github.com/users/${username}/events/public?per_page=${perPage}`;

console.log(`\n🔍 Fetching last ${perPage} public events for: ${username} ...\n`);

// ===== 3️⃣ Fetch GitHub Activity =====
try {
  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} - ${response.statusText}`);
  }

  const events = await response.json();

  // ===== 4️⃣ Handle No Events =====
  if (!Array.isArray(events) || events.length === 0) {
    console.log("ℹ No public events found for this user.");
    process.exit(0);
  }

  // ===== 5️⃣ Display Events =====
  events.forEach((event, index) => {
    console.log(`#${index + 1}`);
    console.log(`📌 Type: ${event.type}`);
    console.log(`📂 Repo: ${event.repo.name}`);
    console.log(`📅 Date: ${event.created_at}`);
    console.log("-------------------------------");
  });

} catch (error) {
  console.error("❌ Error fetching GitHub activity:", error.message);
}
