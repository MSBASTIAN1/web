import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="container">
      <div className="hero">
        <div>
          <div className="kicker">RBAC Starter</div>
          <h1 className="title">
            Seguridad y control de accesos listos para producción
          </h1>
          <p className="subtitle">
            Autenticación con JWT, roles y permisos, y un panel de
            administración para gestionar todo. Conecta tu Postgres y lanza
            rápido.
          </p>
          <div className="ctaRow">
            <Link to="/login" className="btn">
              Entrar al panel
            </Link>
            <a
              href="https://www.postgresql.org/"
              target="_blank"
              rel="noreferrer"
            >
              ¿Por qué Postgres?
            </a>
          </div>
          <div className="badges">
            <span>• Node + TS</span>
            <span>• React + Vite</span>
            <span>• JWT + Cookies httpOnly</span>
          </div>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>¿Qué incluye?</h3>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>Login seguro con refresh token</li>
            <li>Rutas protegidas por rol</li>
            <li>CRUD de roles y permisos</li>
            <li>Diseño oscuro moderno</li>
          </ul>
          <hr />
        </div>
      </div>
    </div>
  );
}
