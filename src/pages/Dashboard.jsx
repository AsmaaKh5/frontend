import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { toast } from "react-toastify";
import {
  FaPlayCircle, FaCheckCircle, FaLock,
  FaChartLine, FaTrophy, FaClock,
} from "react-icons/fa";

const Dashboard = () => {
  const { user }                = useAuth();
  const [courses, setCourses]   = useState([]);
  const [progress, setProgress] = useState({});
  const [selected, setSelected] = useState(null);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get("/courses");
        setCourses(data);
        const progressMap = {};
        await Promise.all(
          data.map(async (course) => {
            try {
              const res = await api.get(`/progress/${course._id}`);
              progressMap[course._id] = res.data;
            } catch {
              progressMap[course._id] = null;
            }
          })
        );
        setProgress(progressMap);
        if (data.length > 0) setSelected(data[0]);
      } catch (err) {
        toast.error("خطأ في تحميل الكورسات");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const markComplete = async (courseId, lessonId) => {
    try {
      const { data } = await api.post("/progress/update", { courseId, lessonId });
      setProgress((prev) => ({ ...prev, [courseId]: data }));
      toast.success("✅ تم تسجيل الدرس كمكتمل!");
    } catch (err) {
      toast.error(err.response?.data?.message || "حدث خطأ");
    }
  };

  if (loading) return (
    <div style={styles.loadingPage}>
      <p>⏳ جاري تحميل الكورسات...</p>
    </div>
  );

  const currentProgress  = selected ? progress[selected._id] : null;
  const completedLessons = currentProgress?.completedLessons || [];
  const progressPct      = selected
    ? Math.round((completedLessons.length / (selected.lessons?.length || 1)) * 100)
    : 0;

  return (
    <div style={styles.page}>

      {/* ─── Header ─── */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>
            مرحباً، <span className="gradient-text">{user?.name}</span>! 💪
          </h1>
          <p style={styles.headerSub}>استمر في رحلتك الرياضية</p>
        </div>
        <div style={styles.statBadge}>
          <FaTrophy style={{ color: "#f97316" }} />
          <span>{courses.length} كورس متاح</span>
        </div>
      </div>

      <div style={styles.layout}>

        {/* ─── Sidebar ─── */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>الكورسات المتاحة</h3>
          {courses.map((course) => {
            const p   = progress[course._id];
            const pct = p
              ? Math.round((p.completedLessons.length / (course.lessons?.length || 1)) * 100)
              : 0;
            return (
              <div
                key={course._id}
                style={{
                  ...styles.courseCard,
                  ...(selected?._id === course._id ? styles.courseCardActive : {}),
                }}
                onClick={() => setSelected(course)}
              >
                <h4 style={styles.courseCardTitle}>{course.title}</h4>
                <div style={styles.progressBar}>
                  <div style={{ ...styles.progressFill, width: `${pct}%` }} />
                </div>
                <span style={styles.progressText}>{pct}% مكتمل</span>
              </div>
            );
          })}
        </aside>

        {/* ─── Main ─── */}
        <main style={styles.main}>
          {selected ? (
            <>
              <div style={styles.courseHeader}>
                <div>
                  <h2 style={styles.courseTitle}>{selected.title}</h2>
                  <p style={styles.courseDesc}>{selected.description}</p>
                </div>
                <div style={styles.bigProgressCircle}>
                  <span className="gradient-text" style={styles.bigProgressNum}>{progressPct}%</span>
                  <span style={styles.bigProgressLabel}>مكتمل</span>
                </div>
              </div>

              <div style={styles.mainProgressBar}>
                <div style={{ ...styles.mainProgressFill, width: `${progressPct}%` }} />
              </div>
              <div style={styles.progressStats}>
                <span style={{ color: "#fdba74" }}><FaCheckCircle /> {completedLessons.length} درس مكتمل</span>
                <span style={{ color: "#9ca3af" }}><FaClock /> {(selected.lessons?.length || 0) - completedLessons.length} درس متبقي</span>
              </div>

              <div style={styles.lessonsList}>
                <h3 style={styles.lessonsTitle}>
                  <FaChartLine color="#f97316" /> محتوى الكورس
                </h3>
                {selected.lessons?.map((lesson, idx) => {
                  const isDone = completedLessons.includes(lesson._id || lesson.id);
                  return (
                    <div
                      key={lesson._id || idx}
                      style={{ ...styles.lessonCard, ...(isDone ? styles.lessonDone : {}) }}
                    >
                      <div style={styles.lessonLeft}>
                        <div style={styles.lessonNum}>{idx + 1}</div>
                        <div>
                          <h4 style={styles.lessonTitle}>{lesson.title}</h4>
                          <p style={styles.lessonDuration}>
                            <FaClock /> {lesson.duration || 30} دقيقة
                          </p>
                        </div>
                      </div>

                      {isDone ? (
                        <span style={styles.doneTag}>
                          <FaCheckCircle /> مكتمل
                        </span>
                      ) : (
                        <button
                          style={styles.startBtn}
                          onClick={() => markComplete(selected._id, lesson._id || lesson.id)}
                        >
                          <FaPlayCircle /> ابدأ
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {progressPct === 100 && (
                <div style={styles.completedBanner}>
                  🏆 مبروك! أكملت هذا الكورس بنجاح!
                </div>
              )}
            </>
          ) : (
            <div style={styles.empty}>
              <FaLock size={50} color="#374151" />
              <p style={{ color: "#6b7280" }}>اختر كورساً من القائمة</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const styles = {
  page:        { background: "#111827", minHeight: "100vh", color: "#f9fafb", direction: "rtl" },
  loadingPage: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", color: "#9ca3af" },

  header: {
    background: "#1f2937",
    padding: "2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(249, 115, 22, 0.1)",
  },
  headerTitle: { fontSize: "1.8rem", margin: 0, fontWeight: "700" },
  headerSub:   { color: "#6b7280", margin: "0.3rem 0 0", fontSize: "0.9rem" },
  statBadge: {
    background: "rgba(249, 115, 22, 0.1)",
    border: "1px solid rgba(249, 115, 22, 0.2)",
    padding: "0.6rem 1.2rem",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.9rem",
    color: "#fdba74",
  },

  layout: { display: "flex", minHeight: "calc(100vh - 130px)" },

  sidebar: {
    width: "280px",
    background: "#1f2937",
    borderLeft: "1px solid rgba(255, 255, 255, 0.05)",
    padding: "1.5rem",
    flexShrink: 0,
    overflowY: "auto",
  },
  sidebarTitle: { color: "#fdba74", marginBottom: "1rem", fontSize: "0.9rem", fontWeight: "600" },
  courseCard: {
    background: "#111827",
    padding: "1rem",
    borderRadius: "12px",
    marginBottom: "0.8rem",
    cursor: "pointer",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    transition: "all 0.2s",
  },
  courseCardActive: {
    border: "1px solid rgba(249, 115, 22, 0.4)",
    background: "rgba(249, 115, 22, 0.06)",
  },
  courseCardTitle:  { fontSize: "0.9rem", marginBottom: "0.8rem", color: "#e5e7eb" },
  progressBar:  { background: "rgba(255,255,255,0.08)", borderRadius: "10px", height: "5px", marginBottom: "0.4rem" },
  progressFill: { background: "linear-gradient(90deg, #f97316, #ec4899)", height: "100%", borderRadius: "10px", transition: "width 0.5s ease" },
  progressText: { color: "#6b7280", fontSize: "0.75rem" },

  main: { flex: 1, padding: "2rem", overflowY: "auto" },
  courseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "1.5rem",
    flexWrap: "wrap",
    gap: "1rem",
  },
  courseTitle: { fontSize: "1.8rem", margin: "0 0 0.5rem", fontWeight: "700" },
  courseDesc:  { color: "#6b7280", margin: 0, lineHeight: 1.6, fontSize: "0.95rem" },

  bigProgressCircle: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    border: "3px solid rgba(249, 115, 22, 0.3)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(249, 115, 22, 0.05)",
    flexShrink: 0,
  },
  bigProgressNum:   { fontSize: "1.5rem", fontWeight: "800" },
  bigProgressLabel: { fontSize: "0.7rem", color: "#6b7280" },

  mainProgressBar:  { background: "rgba(255,255,255,0.06)", borderRadius: "10px", height: "8px", marginBottom: "0.8rem" },
  mainProgressFill: { background: "linear-gradient(90deg, #f97316, #ec4899)", height: "100%", borderRadius: "10px", transition: "width 0.5s ease" },
  progressStats:    { display: "flex", gap: "2rem", fontSize: "0.9rem", marginBottom: "2rem" },

  lessonsList:  { marginTop: "1rem" },
  lessonsTitle: { fontSize: "1.1rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: "600" },
  lessonCard: {
    background: "#1f2937",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    padding: "1.2rem 1.5rem",
    marginBottom: "0.8rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "all 0.2s",
  },
  lessonDone: {
    border: "1px solid rgba(249, 115, 22, 0.2)",
    background: "rgba(249, 115, 22, 0.04)",
  },
  lessonLeft:     { display: "flex", alignItems: "center", gap: "1rem" },
  lessonNum: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "rgba(249, 115, 22, 0.12)",
    border: "1px solid rgba(249, 115, 22, 0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    flexShrink: 0,
    fontSize: "0.9rem",
    color: "#fdba74",
  },
  lessonTitle:    { margin: "0 0 0.3rem", fontSize: "0.95rem", fontWeight: "500", color: "#e5e7eb" },
  lessonDuration: { color: "#6b7280", fontSize: "0.8rem", margin: 0, display: "flex", alignItems: "center", gap: "0.3rem" },
  doneTag: { color: "#fdba74", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" },
  startBtn: {
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    color: "#fff",
    border: "none",
    padding: "0.6rem 1.2rem",
    borderRadius: "20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    fontWeight: "600",
    fontSize: "0.85rem",
    boxShadow: "0 4px 15px rgba(249, 115, 22, 0.3)",
    fontFamily: "Poppins, sans-serif",
  },
  completedBanner: {
    background: "linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(236, 72, 153, 0.15))",
    border: "1px solid rgba(249, 115, 22, 0.3)",
    color: "#f9fafb",
    padding: "1.5rem",
    borderRadius: "16px",
    textAlign: "center",
    fontSize: "1.2rem",
    fontWeight: "700",
    marginTop: "1.5rem",
  },
  empty: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "50vh", gap: "1rem", fontSize: "1.1rem" },
};

export default Dashboard;