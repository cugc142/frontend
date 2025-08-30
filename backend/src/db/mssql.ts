import sql from "mssql";
import dotenv from "dotenv";
dotenv.config();

const config: sql.config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: String(process.env.DB_HOST || "localhost"),
  database: process.env.DB_NAME,
  port: parseInt(String(process.env.DB_PORT || "1433"), 10),
  options: {
    encrypt: String(process.env.DB_ENCRYPT || "true") === "true",
    trustServerCertificate: String(process.env.DB_TRUST_CERT || "true") === "true"
  },
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 }
};

export const pool = new sql.ConnectionPool(config);
export const poolPromise = pool.connect();

export { sql };
