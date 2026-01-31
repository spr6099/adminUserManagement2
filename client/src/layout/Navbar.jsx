import { useAuth } from "../hooks/useContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <h3>My App</h3>

      <div className="nav-right">
        <span>{user?.email}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
