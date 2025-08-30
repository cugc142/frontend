import { http } from "./http";

export async function loginApi(correo: string, password: string) {
  return http("/auth/login", { method: "POST", body: JSON.stringify({ correo, password }) });
}
