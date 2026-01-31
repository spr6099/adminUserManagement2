import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useContext";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="sidebar">
      <h2>{user.role} Dashboard</h2>

      {user?.role === "admin" && (<>
        <NavLink to="/admin">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
      </>
      )}
      {user?.role === "user" && (<>
        <NavLink to="/user">User Panel</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </>
      )}

    </div>
  );
};

export default Sidebar;
