import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ✅ حماية صفحات المستخدمين المسجلين
export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={{ textAlign: "center", marginTop: "5rem", color: "#fff" }}>
      ⏳ جاري التحميل...
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

// ✅ حماية صفحات الأدمن فقط
export const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={{ textAlign: "center", marginTop: "5rem", color: "#fff" }}>
      ⏳ جاري التحميل...
    </div>
  );

  if (!user)                 return <Navigate to="/login"     replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
};