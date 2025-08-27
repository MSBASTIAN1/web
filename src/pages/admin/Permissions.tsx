import { useEffect, useState } from "react";
import api from "../../api/client";
import AdminNav from "../../components/AdminNav";

export default function Permissions() {
  const [perms, setPerms] = useState<any[]>([]);
  const [name, setName] = useState("");

  async function load() {
    const r = await api.get("/admin/permissions");
    setPerms(r.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function create() {
    if (!name.trim()) return;
    await api.post("/admin/permissions", { name });
    setName("");
    await load();
  }

  async function remove(id: number) {
    await api.delete(`/admin/permissions/${id}`);
    setPerms((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="container">
      <AdminNav />
      <div className="card">
        <div className="row">
          <input
            className="input"
            placeholder="Nuevo permiso"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn" onClick={create}>
            Crear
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
            {perms.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>
                  <button className="btn" onClick={() => remove(p.id)}>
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
