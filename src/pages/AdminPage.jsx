import { useState, useEffect } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import {
  FaUsers, FaBook, FaChartBar,
  FaUserCheck, FaTrophy, FaSearch,
} from "react-icons/fa";

const AdminPage = () => {
  const [users, setUsers]         = useState([]);
  const [courses, setCourses]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [usersRes, coursesRes] = await Promise.all([
          api.get("/auth/users"),
          api.get("/courses"),
        ]);
        setUsers(usersRes.data);
        setCourses(coursesRes.data);
      } catch (err) {
        toast.error("خطأ في تحميل البيانات");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );
  const totalStudents = users.filter((u) => u.role === "student").length;

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", color: "#9ca3af" }}>
      ⏳ جاري تحميل لوحة الإدارة...
    </div>
  );

  return (
    <div style={styles.page}>

      {/* ─── Header ─── */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>
            🛡️ لوحة <span className="gradient-text">الإدارة</span>
          </h1>
          <p style={styles.headerSub}>إدارة المتدربين والكورسات</p>
        </div>
      </div>

      {/* ─── Tabs ─── */}
      <div style={styles.tabs}>
        {[
          { id: "overview", label: "نظرة عامة", icon: <FaChartBar />  },
          { id: "users",    label: "المتدربين",  icon: <FaUsers />     },
          { id: "courses",  label: "الكورسات",   icon: <FaBook />      },
        ].map((tab) => (
          <button
            key={tab.id}
            style={{ ...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {}) }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div style={styles.content}>

        {/* ─── Overview ─── */}
        {activeTab === "overview" && (
          <div>
            <div style={styles.statsGrid}>
              {[
                { icon: <FaUsers />,     color: "#f97316", num: totalStudents,  label: "إجمالي المتدربين" },
                { icon: <FaBook />,      color: "#ec4899", num: courses.length, label: "الكورسات المتاحة" },
                { icon: <FaUserCheck />, color: "#fdba74", num: users.length,   label: "كل المستخدمين"   },
                { icon: <FaTrophy />,    color: "#e5e7eb", num: "—",            label: "شهادات صادرة"     },
              ].map((stat) => (
                <div key={stat.label} style={styles.statCard}>
                  <div style={{ ...styles.statIcon, color: stat.color }}>{stat.icon}</div>
                  <div style={{ ...styles.statNum,  color: stat.color }}>{stat.num}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>

            <h3 style={styles.sectionTitle}>
              <FaUsers color="#f97316" /> أحدث المتدربين
            </h3>
            <div style={styles.table}>
              <div style={styles.tableHeader}>
                <span>الاسم</span>
                <span>البريد</span>
                <span>الدور</span>
                <span>تاريخ التسجيل</span>
              </div>
              {users.slice(0, 5).map((u) => (
                <div key={u._id} style={styles.tableRow}>
                  <span style={styles.userName}>{u.name}</span>
                  <span style={styles.userEmail}>{u.email}</span>
                  <span style={{
                    ...styles.roleBadge,
                    background: u.role === "admin"
                      ? "rgba(249, 115, 22, 0.15)"
                      : "rgba(236, 72, 153, 0.1)",
                    color: u.role === "admin" ? "#fdba74" : "#f9a8d4",
                    border: u.role === "admin"
                      ? "1px solid rgba(249, 115, 22, 0.3)"
                      : "1px solid rgba(236, 72, 153, 0.3)",
                  }}>
                    {u.role === "admin" ? "أدمن" : "متدرب"}
                  </span>
                  <span style={styles.userDate}>
                    {new Date(u.createdAt).toLocaleDateString("ar-EG")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── Users ─── */}
        {activeTab === "users" && (
          <div>
            <div style={styles.searchBar}>
              <FaSearch color="#6b7280" />
              <input
                type="text"
                placeholder="ابحث عن متدرب..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={styles.searchInput}
              />
            </div>
            <div style={styles.table}>
              <div style={styles.tableHeader}>
                <span>الاسم</span>
                <span>البريد</span>
                <span>الدور</span>
                <span>تاريخ التسجيل</span>
              </div>
              {filteredUsers.length === 0 ? (
                <div style={styles.empty}>لا يوجد مستخدمين</div>
              ) : (
                filteredUsers.map((u) => (
                  <div key={u._id} style={styles.tableRow}>
                    <span style={styles.userName}>{u.name}</span>
                    <span style={styles.userEmail}>{u.email}</span>
                    <span style={{
                      ...styles.roleBadge,
                      background: u.role === "admin"
                        ? "rgba(249, 115, 22, 0.15)"
                        : "rgba(236, 72, 153, 0.1)",
                      color: u.role === "admin" ? "#fdba74" : "#f9a8d4",
                      border: u.role === "admin"
                        ? "1px solid rgba(249, 115, 22, 0.3)"
                        : "1px solid rgba(236, 72, 153, 0.3)",
                    }}>
                      {u.role === "admin" ? "أدمن" : "متدرب"}
                    </span>
                    <span style={styles.userDate}>
                      {new Date(u.createdAt).toLocaleDateString("ar-EG")}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ─── Courses ─── */}
        {activeTab === "courses" && (
          <div style={styles.coursesGrid}>
            {courses.map((course) => (
              <div key={course._id} style={styles.courseCard}>
                <div style={styles.courseCardHeader}>
                  <FaBook size={20} color="#f97316" />
                  <span style={styles.lessonsCount}>
                    {course.lessons?.length || 0} درس
                  </span>
                </div>
                <h3 style={styles.courseCardTitle}>{course.title}</h3>
                <p style={styles.courseCardDesc}>{course.description}</p>
                <div style={styles.courseCardFooter}>
                  <span style={styles.levelBadge}>{course.level || "مبتدئ"}</span>
                  <span style={styles.courseDate}>
                    {new Date(course.createdAt).toLocaleDateString("ar-EG")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

const styles = {
  page:        { background: "#111827", minHeight: "100vh", color: "#f9fafb", direction: "rtl" },
  header:      { padding: "2rem", borderBottom: "1px solid rgba(249, 115, 22, 0.1)", background: "#1f2937" },
  headerTitle: { fontSize: "2rem", margin: 0, fontWeight: "700" },
  headerSub:   { color: "#6b7280", margin: "0.5rem 0 0", fontSize: "0.9rem" },

  tabs: {
    display: "flex",
    gap: "0.5rem",
    padding: "1rem 2rem",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    background: "#1f2937",
  },
  tab: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#6b7280",
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.9rem",
    fontFamily: "Poppins, sans-serif",
    transition: "all 0.2s",
  },
  tabActive: {
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    border: "1px solid transparent",
    color: "#fff",
    boxShadow: "0 5px 15px rgba(249, 115, 22, 0.3)",
  },

  content: { padding: "2rem" },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "1.5rem",
    marginBottom: "2.5rem",
  },
  statCard: {
    background: "#1f2937",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "1.5rem",
    textAlign: "center",
  },
  statIcon:  { fontSize: "2rem", marginBottom: "0.8rem" },
  statNum:   { fontSize: "2.5rem", fontWeight: "800", display: "block", marginBottom: "0.3rem" },
  statLabel: { color: "#6b7280", fontSize: "0.85rem" },

  sectionTitle: {
    fontSize: "1.1rem",
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: "600",
    color: "#e5e7eb",
    marginTop: "1rem",
  },

  table: {
    background: "#1f2937",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    overflow: "hidden",
  },
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 100px 120px",
    padding: "1rem 1.5rem",
    background: "rgba(249, 115, 22, 0.08)",
    color: "#fdba74",
    fontWeight: "600",
    fontSize: "0.85rem",
    borderBottom: "1px solid rgba(249, 115, 22, 0.15)",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 100px 120px",
    padding: "1rem 1.5rem",
    borderTop: "1px solid rgba(255,255,255,0.04)",
    alignItems: "center",
  },
  userName:  { fontWeight: "500", fontSize: "0.95rem", color: "#f9fafb" },
  userEmail: { color: "#6b7280", fontSize: "0.85rem" },
  roleBadge: {
    padding: "0.3rem 0.8rem",
    borderRadius: "15px",
    fontSize: "0.78rem",
    fontWeight: "600",
    display: "inline-block",
    width: "fit-content",
  },
  userDate: { color: "#4b5563", fontSize: "0.8rem" },
  empty:    { padding: "3rem", textAlign: "center", color: "#4b5563" },

  searchBar: {
    display: "flex",
    alignItems: "center",
    gap: "0.8rem",
    background: "#1f2937",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "0.8rem 1rem",
    marginBottom: "1.5rem",
    maxWidth: "400px",
  },
   searchInput: {
    background: "transparent",
    border: "none",
    color: "#f9fafb",
    fontSize: "0.95rem",
    outline: "none",
    flex: 1,
    fontFamily: "Poppins, sans-serif",
  },

  coursesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1.5rem",
  },
  courseCard: {
    background: "#1f2937",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "1.5rem",
    transition: "all 0.2s",
  },
  courseCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  },
  lessonsCount: {
    background: "rgba(249, 115, 22, 0.1)",
    border: "1px solid rgba(249, 115, 22, 0.2)",
    padding: "0.3rem 0.8rem",
    borderRadius: "15px",
    fontSize: "0.8rem",
    color: "#fdba74",
  },
  courseCardTitle:  { fontSize: "1rem", marginBottom: "0.5rem", fontWeight: "600", color: "#f9fafb" },
  courseCardDesc:   { color: "#6b7280", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "1rem" },
  courseCardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  levelBadge: {
    background: "rgba(236, 72, 153, 0.1)",
    border: "1px solid rgba(236, 72, 153, 0.2)",
    color: "#f9a8d4",
    padding: "0.3rem 0.8rem",
    borderRadius: "15px",
    fontSize: "0.8rem",
  },
  courseDate: { color: "#4b5563", fontSize: "0.8rem" },
};

export default AdminPage;