import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaDumbbell, FaSignOutAlt, FaUser } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <FaDumbbell style={{ color: "#f97316" }} />
        <span className="gradient-text">FitLMS</span>
      </Link>

      <div style={styles.links}>
        {!user ? (
          <>
            <Link to="/login"    style={styles.link}>تسجيل الدخول</Link>
            <Link to="/register" style={styles.btnPrimary}>سجل الآن</Link>
          </>
        ) : (
          <>
            <span style={styles.welcome}>
              <FaUser /> {user.name}
            </span>
            {user.role === "admin" && (
              <Link to="/admin" style={styles.link}>لوحة الأدمن</Link>
            )}
            <Link to="/dashboard" style={styles.link}>داشبورد</Link>
            <button onClick={handleLogout} style={styles.btnLogout}>
              <FaSignOutAlt /> خروج
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "rgba(17, 24, 39, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 5px 30px rgba(249, 115, 22, 0.1)",
    borderBottom: "1px solid rgba(249, 115, 22, 0.15)",
    direction: "rtl",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    textDecoration: "none",
    fontSize: "1.5rem",
    fontWeight: "800",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "1.2rem",
  },
  link: {
    color: "#9ca3af",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "color 0.2s",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    color: "#fff",
    padding: "0.5rem 1.3rem",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "0.9rem",
    boxShadow: "0 5px 25px rgba(249, 115, 22, 0.4)",
  },
  btnLogout: {
    background: "transparent",
    border: "1px solid rgba(249, 115, 22, 0.3)",
    color: "#fdba74",
    padding: "0.4rem 1rem",
    borderRadius: "20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.85rem",
    fontFamily: "Poppins, sans-serif",
  },
  welcome: {
    color: "#fdba74",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.9rem",
  },
};

export default Navbar;