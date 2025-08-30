import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@auth/useAuth";
import { loginApi } from "@services/auth.api";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const nav = useNavigate();
  const { login } = useAuth();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const data = await loginApi(correo, password) as any;
      login(data.token, data.user);
      nav("/");
    } catch (e) {
      setError("Credenciales inválidas");
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <label>
          Correo
          <input value={correo} onChange={e => setCorreo(e.target.value)} type="email" required />
        </label>
        <label>
          Contraseña
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
        </label>
        <button>Entrar</button>
        {error && <div role="alert" style={{ color: "crimson" }}>{error}</div>}
      </form>
    </div>
  );
}
