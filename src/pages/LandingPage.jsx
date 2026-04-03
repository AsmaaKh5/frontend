import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaDumbbell, FaTrophy, FaChartLine, FaPlayCircle } from "react-icons/fa";

const features = [
  { icon: <FaDumbbell />,   title: "تدريب احترافي",  desc: "برامج تدريبية مصممة من قبل خبراء معتمدين" },
  { icon: <FaChartLine />,  title: "تتبع التقدم",    desc: "راقب تقدمك يومياً بإحصائيات تفصيلية"      },
  { icon: <FaTrophy />,     title: "شهادات معتمدة",  desc: "احصل على شهادة إتمام عند إنهاء الكورس"    },
  { icon: <FaPlayCircle />, title: "محتوى تفاعلي",   desc: "فيديوهات ودروس تفاعلية في أي وقت ومكان"   },
];

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div style={styles.page}>

      {/* ─── Glow ─── */}
      <div style={styles.glowTop} />
      <div style={styles.glowBottom} />

      {/* ─── Hero ─── */}
      <section style={styles.hero}>
        <div style={styles.tag}>
          <FaDumbbell /> منصة التدريب الرياضي الأولى
        </div>

        <h1 style={styles.heroTitle}>
          ابدأ رحلتك الرياضية{" "}
          <span className="gradient-text">اليوم</span>
        </h1>

        <p style={styles.heroSubtitle}>
          منصة تدريب رياضي متكاملة تساعدك على الوصول لأهدافك بأساليب علمية واحترافية
        </p>

        <div style={styles.heroBtns}>
          {user ? (
            <Link to="/dashboard" style={styles.btnPrimary}>
              اذهب للداشبورد ←
            </Link>
          ) : (
            <>
              <Link to="/register" style={styles.btnPrimary}>ابدأ مجاناً ←</Link>
              <Link to="/login"    style={styles.btnSecondary}>تسجيل الدخول</Link>
            </>
          )}
        </div>

        {/* Stats */}
        <div style={styles.stats}>
          {[
            { num: "50+",  label: "كورس تدريبي" },
            { num: "500+", label: "متدرب نشط"   },
            { num: "95%",  label: "نسبة الرضا"  },
          ].map((s) => (
            <div key={s.label} style={styles.statCard}>
              <span className="gradient-text" style={styles.statNum}>{s.num}</span>
              <span style={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features ─── */}
      <section style={styles.features}>
        <div style={styles.sectionTag}>لماذا FitLMS؟</div>
        <h2 style={styles.sectionTitle}>
          كل حاجة محتاجها في{" "}
          <span className="gradient-text">مكان واحد</span>
        </h2>
        <div style={styles.featuresGrid}>
          {features.map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={styles.cta}>
        <div style={styles.ctaCard}>
          <h2 style={styles.ctaTitle}>مستعد تبدأ؟</h2>
          <p style={styles.ctaDesc}>انضم لآلاف المتدربين وحقق أهدافك الرياضية</p>
          <Link to="/register" style={styles.btnPrimary}>سجل مجاناً الآن</Link>
        </div>
      </section>

    </div>
  );
};

const styles = {
  page: {
    background: "#111827",
    color: "#f9fafb",
    minHeight: "100vh",
    direction: "rtl",
    overflow: "hidden",
    position: "relative",
  },

  // Glow
  glowTop: {
    position: "fixed",
    top: "-150px",
    right: "-150px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(249, 115, 22, 0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
    animation: "float 6s ease-in-out infinite",
  },
  glowBottom: {
    position: "fixed",
    bottom: "-150px",
    left: "-150px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
    animation: "float 8s ease-in-out infinite reverse",
  },

  // Hero
  hero: {
    padding: "6rem 2rem 4rem",
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
  },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "rgba(249, 115, 22, 0.1)",
    border: "1px solid rgba(249, 115, 22, 0.25)",
    color: "#fdba74",
    padding: "0.5rem 1.3rem",
    borderRadius: "25px",
    fontSize: "0.9rem",
    marginBottom: "2rem",
  },
  heroTitle: {
    fontSize: "clamp(2.5rem, 6vw, 4rem)",
    fontWeight: "800",
    marginBottom: "1.5rem",
    lineHeight: 1.2,
    color: "#f9fafb",
  },
  heroSubtitle: {
    fontSize: "1.1rem",
    color: "#9ca3af",
    marginBottom: "2.5rem",
    lineHeight: 1.8,
    maxWidth: "600px",
    margin: "0 auto 2.5rem",
  },
  heroBtns: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "4rem",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    color: "#fff",
    padding: "0.9rem 2.5rem",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "1rem",
    display: "inline-block",
    boxShadow: "0 5px 25px rgba(249, 115, 22, 0.4)",
  },
  btnSecondary: {
    border: "1px solid rgba(249, 115, 22, 0.35)",
    color: "#fdba74",
    padding: "0.9rem 2.5rem",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "1rem",
    background: "transparent",
  },

  // Stats
  stats: {
    display: "flex",
    gap: "2rem",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  statCard: {
    background: "#1f2937",
    border: "1px solid rgba(249, 115, 22, 0.15)",
    padding: "1.5rem 2rem",
    borderRadius: "16px",
    textAlign: "center",
    minWidth: "130px",
    boxShadow: "0 8px 30px rgba(249, 115, 22, 0.08)",
  },
  statNum:   { display: "block", fontSize: "2.2rem", fontWeight: "800" },
  statLabel: { color: "#9ca3af", fontSize: "0.85rem", marginTop: "0.3rem", display: "block" },

  // Features
  features: {
    padding: "5rem 2rem",
    maxWidth: "1100px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  sectionTag: {
    display: "inline-block",
    background: "rgba(249, 115, 22, 0.1)",
    border: "1px solid rgba(249, 115, 22, 0.25)",
    color: "#fdba74",
    padding: "0.4rem 1.2rem",
    borderRadius: "25px",
    fontSize: "0.85rem",
    marginBottom: "1rem",
  },
  sectionTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "3rem",
    color: "#f9fafb",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "1.5rem",
  },
  featureCard: {
    background: "#1f2937",
    border: "1px solid rgba(255, 255, 255, 0.06)",
    padding: "2rem",
    borderRadius: "16px",
    textAlign: "center",
    transition: "all 0.3s",
  },
  featureIcon: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
    background: "linear-gradient(135deg, #f97316, #ec4899)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  featureTitle: { fontSize: "1.1rem", marginBottom: "0.7rem", fontWeight: "600", color: "#f9fafb" },
  featureDesc:  { color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.7 },

  // CTA
  cta: {
    padding: "3rem 2rem 6rem",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
  },
  ctaCard: {
    background: "linear-gradient(135deg, rgba(249, 115, 22, 0.08), rgba(236, 72, 153, 0.08))",
    border: "1px solid rgba(249, 115, 22, 0.2)",
    borderRadius: "24px",
    padding: "4rem 2rem",
    maxWidth: "700px",
    margin: "0 auto",
  },
  ctaTitle: { fontSize: "2.2rem", fontWeight: "800", marginBottom: "1rem", color: "#f9fafb" },
  ctaDesc:  { color: "#9ca3af", marginBottom: "2rem", fontSize: "1.1rem" },
};

export default LandingPage;