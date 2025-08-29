import pkg from "pg";
const { Pool } = pkg;

const {
  PGHOST = "localhost",
  PGPORT = 5432,
  PGDATABASE = "appdb",
  PGUSER = "app",
  PGPASSWORD = "app",
  PGSSLMODE
} = process.env;

const pool = new Pool({
  host: PGHOST,
  port: Number(PGPORT),
  database: PGDATABASE,
  user: PGUSER,
  password: PGPASSWORD,
  ssl: PGSSLMODE ? { rejectUnauthorized: PGSSLMODE !== "disable" } : false
});

export async function ping() {
  const r = await pool.query("SELECT 1 AS ok");
  return r.rows[0].ok === 1;
}
export const query = (text, params) => pool.query(text, params);
