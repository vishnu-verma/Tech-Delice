import { existsSync } from "node:fs";
import EmbeddedPostgres from "embedded-postgres";

const databaseDir = "./.pgdata";
const databaseName = "tech_delice";

const pg = new EmbeddedPostgres({
  databaseDir,
  user: "postgres",
  password: "postgres",//gfcvbhnjkm
  port: 5432,
  persistent: true,
  onLog: (message) => console.log(`[pg] ${message}`),
  onError: (message) => console.error(`[pg:error] ${message}`),
});

if (!existsSync(`${databaseDir}/PG_VERSION`)) {
  console.log("Initialising embedded PostgreSQL cluster...");
  await pg.initialise();
}

await pg.start();
console.log("Embedded PostgreSQL started on localhost:5432");

const client = pg.getPgClient("postgres");
await client.connect();
try {
  await client.query(`CREATE DATABASE "${databaseName}"`);
  console.log(`Created database ${databaseName}`);
} catch (error) {
  if (error?.code !== "42P04") throw error;
}
await client.end();

console.log("DATABASE_URL is ready. Keep this process running while using the app.");
setInterval(() => {}, 1 << 30);
