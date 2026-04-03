import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { FaDumbbell } from "react-icons/fa";

const RegisterPage = () => {
  const [form, setForm]       = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { register }          = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("تم التسجيل بنجاح! 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "خطأ في التسجيل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.glow} />

      <div style={styles.card}>
        <div style={styles.logo}>
          <FaDumbbell style={{ color: "#f97316" }} />
          <span className="gradient-text">FitLMS</span>
        </div>
        <h2 style={styles.title}>إنشاء حساب جديد</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {[
            { label: "الاسم",             name: "name",     type: "text",     placeholder: "محمد أحمد"            },
            { label: "البريد الإلكتروني", name: "email",    type: "email",    placeholder: "example@email.com"     },
            { label: "كلمة المرور",       name: "password", type: "password", placeholder: "6 أحرف على الأقل ..." },
          ].map((field) => (
            <div key={field.name} style={styles.field}>
              <label style={styles.label}>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                style={styles.input}
                placeholder={field.placeholder}
                required
              />
            </div>
          ))}

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "⏳ جاري التسجيل..." : "إنشاء الحساب ←"}
          </button>
        </form>

        <p style={styles.footer}>
          عندك حساب؟{" "}
          <Link to="/login" style={styles.link}>سجل دخول</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#111827",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    direction: "rtl",
    padding: "1rem",
    position: "relative",
    overflow: "hidden",
  },
  glow: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(249, 115, 22, 0.07) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  card: {
    background: "#1f2937",
    border: "1px solid rgba(249, 115, 22, 0.15)",
    padding: "2.5rem",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "420px",
    position: "relative",
    zIndex: 1,
    boxShadow: "0 10px 40px rgba(249, 115, 22, 0.1)",
  },
  logo: {
    fontSize: "1.8rem",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  title:  { textAlign: "center", color: "#f9fafb", marginBottom: "2rem", fontSize: "1.3rem", fontWeight: "600" },
  form:   { display: "flex", flexDirection: "column", gap: "1.2rem" },
  field:  { display: "flex", flexDirection: "column", gap: "0.5rem" },
  label:  { color: "#9ca3af", fontSize: "0.85rem" },
  input: {
    background: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    color: "#f9fafb",
    padding: "0.9rem 1rem",
    borderRadius: "10px",
    fontSize: "1rem",
    outline: "none",
    fontFamily: "Poppins, sans-serif",
  },
  btn: {
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    color: "#fff",
    padding: "0.9rem",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "0.5rem",
    boxShadow: "0 5px 25px rgba(249, 115, 22, 0.35)",
    fontFamily: "Poppins, sans-serif",
  },
  footer: { textAlign: "center", color: "#6b7280", marginTop: "1.5rem", fontSize: "0.9rem" },
  link:   { color: "#fdba74", textDecoration: "none", fontWeight: "600" },
};

export default RegisterPage;