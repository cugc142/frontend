import "dotenv/config";
import { poolPromise, sql } from "../src/db/mssql";
import bcrypt from "bcryptjs";

async function main() {
  const pool = await poolPromise;

  // crear usuarios si no existen
  const users = [
    { nombre: "Tecnico Demo", correo: "tecnico@demo.com", password: "demo123", rol: "tecnico" as const },
    { nombre: "Coordinador Demo", correo: "coordinador@demo.com", password: "demo123", rol: "coordinador" as const }
  ];

  for (const u of users) {
    const exists = await pool.request().input("correo", sql.NVarChar(150), u.correo)
      .query("SELECT 1 FROM usuarios WHERE correo=@correo");
    if (exists.recordset.length === 0) {
      const hash = await bcrypt.hash(u.password, 10);
      await pool.request()
        .input("nombre", sql.NVarChar(100), u.nombre)
        .input("correo", sql.NVarChar(150), u.correo)
        .input("password_hash", sql.NVarChar(200), hash)
        .input("rol", sql.NVarChar(20), u.rol)
        .query("INSERT INTO usuarios (nombre, correo, password_hash, rol) VALUES (@nombre, @correo, @password_hash, @rol)");
      console.log("Usuario creado:", u.correo);
    } else {
      console.log("Usuario ya existe:", u.correo);
    }
  }
}

main().then(() => {
  console.log("Seed completo");
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
