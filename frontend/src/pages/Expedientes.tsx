import { useEffect, useState } from "react";
import { useAuth } from "@auth/useAuth";
import { listExpedientes } from "@services/expedientes.api";

export default function Expedientes() {
  const { token } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listExpedientes(token, { pagina: 1, q })
      .then((d: any) => setItems(d.data))
      .finally(() => setLoading(false));
  }, [token, q]);

  return (
    <div style={{ padding: 16 }}>
      <h2>Expedientes</h2>
      <input placeholder="Buscar..." value={q} onChange={e => setQ(e.target.value)} />
      {loading ? <p>Cargando...</p> : (
        <table>
          <thead><tr><th>Código</th><th>Descripción</th><th>Estado</th></tr></thead>
          <tbody>
            {items.map(x => (
              <tr key={x.id}><td>{x.codigo}</td><td>{x.descripcion}</td><td>{x.estado}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
