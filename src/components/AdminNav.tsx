import { NavLink } from "react-router-dom";

export default function AdminNav() {
  return (
    <div
      className="row"
      style={{ justifyContent: "space-between", marginBottom: 16 }}
    >
      <div className="nav">
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/roles"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Roles
        </NavLink>
        <NavLink
          to="/admin/permissions"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Permisos
        </NavLink>
      </div>
    </div>
  );
}
