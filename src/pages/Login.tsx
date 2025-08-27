import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      await login(email, password);
      nav("/admin");
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Credenciales inválidas");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="loginWrap">
      <div className="card loginCard">
        <h2 style={{ marginTop: 0, marginBottom: 6 }}>Bienvenido</h2>
        <p className="subtitle" style={{ marginTop: 0 }}>
          Ingresa con tu cuenta para administrar roles y permisos.
        </p>
        <form
          className="row"
          onSubmit={onSubmit}
          style={{ flexDirection: "column", gap: 12 }}
        >
          <input
            className="input"
            placeholder="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {err && <div style={{ color: "#ff6b6b" }}>{err}</div>}
          <button className="btn" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p style={{ marginTop: 12, color: "var(--muted)" }}>
          ¿No tienes cuenta? <a href="/register">Regístrate</a>
        </p>
      </div>
    </div>
  );
}
