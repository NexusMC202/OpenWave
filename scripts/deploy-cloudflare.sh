#!/usr/bin/env bash
set -euo pipefail

npm run build
wrangler deploy

database_id="$(wrangler d1 list --json | node -e '
let input = "";
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  const databases = JSON.parse(input);
  const database = databases.find((item) => item.name === "openwave-db");
  if (!database) process.exit(1);
  process.stdout.write(database.uuid);
});
')"

node -e '
const fs = require("node:fs");
const databaseId = process.argv[1];
fs.writeFileSync("/tmp/openwave-d1.json", JSON.stringify({
  d1_databases: [{
    binding: "DB",
    database_name: "openwave-db",
    database_id: databaseId,
    migrations_dir: process.cwd() + "/drizzle"
  }]
}));
' "$database_id"

wrangler d1 migrations apply DB --remote --config /tmp/openwave-d1.json
