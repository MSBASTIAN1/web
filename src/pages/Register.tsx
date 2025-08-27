import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/client";

export default function Register() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (password.length < 8)
      return setErr("La contraseña debe tener mínimo 8 caracteres.");
    if (password !== confirm) return setErr("Las contraseñas no coinciden.");
    setLoading(true);
    try {
      await api.post("/auth/register", {
        email,
        password,
        name: name || undefined,
      });
      setOk(true);
      setTimeout(() => nav("/login"), 900);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "No se pudo registrar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="loginWrap">
      <div className="card loginCard">
        <h2 style={{ marginTop: 0, marginBottom: 6 }}>Crear cuenta</h2>
        <p className="subtitle" style={{ marginTop: 0 }}>
          Regístrate para luego solicitar rol <b>admin</b>.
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
            placeholder="Nombre (opcional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input"
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Confirmar contraseña"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          {err && <div style={{ color: "#ff6b6b" }}>{err}</div>}
          {ok && (
            <div style={{ color: "#7CFC9A" }}>
              ¡Cuenta creada! Redirigiendo…
            </div>
          )}
          <button className="btn" disabled={loading}>
            {loading ? "Creando..." : "Crear cuenta"}
          </button>
        </form>
        <p style={{ marginTop: 12, color: "var(--muted)" }}>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
