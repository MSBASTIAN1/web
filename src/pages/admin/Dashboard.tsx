import { useAuth } from "../../context/AuthContext";
import AdminNav from "../../components/AdminNav";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="container">
      <AdminNav />
      <div className="card">
        <h2>Panel Admin</h2>
        <p>Bienvenido {user?.email}</p>
        <p>Roles: {user?.roles.join(", ")}</p>
        <button className="btn" onClick={logout} style={{ marginTop: 12 }}>
          Salir
        </button>
      </div>
    </div>
  );
}
