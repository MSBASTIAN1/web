import { useEffect, useState } from "react";
import api from "../../api/client";
import AdminNav from "../../components/AdminNav";

export default function Roles() {
  const [roles, setRoles] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const r = await api.get("/admin/roles");
    setRoles(r.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function create() {
    if (!name.trim()) return;
    setLoading(true);
    await api.post("/admin/roles", { name });
    setName("");
    await load();
    setLoading(false);
  }

  async function remove(id: number) {
    await api.delete(`/admin/roles/${id}`);
    setRoles((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="container">
      <AdminNav />
      <div className="card">
        <div className="row">
          <input
            className="input"
            placeholder="Nuevo rol"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn" onClick={create} disabled={loading}>
            {loading ? "Creando..." : "Crear"}
          </button>
        </div>
        <hr />
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>
                  <button className="btn" onClick={() => remove(r.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
