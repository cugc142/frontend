import { http } from "./http";

export async function listExpedientes(token: string, params: { pagina?: number; q?: string; estado?: string } = {}) {
  const qs = new URLSearchParams();
  if (params.pagina) qs.set("pagina", String(params.pagina));
  if (params.q) qs.set("q", params.q);
  if (params.estado) qs.set("estado", params.estado);
  return http(`/expedientes?${qs.toString()}`, {}, token);
}

export async function getExpediente(token: string, id: number) {
  return http(`/expedientes/${id}`, {}, token);
}
