import React from "react";

export default function App() {
  return (
    <div style={styles.page}>
      <div style={styles.gridBg} />

      {/* NAVBAR */}
      <nav style={styles.nav}>
        <div style={styles.logo}>⚡ JEMAR RUSEL</div>

        <div style={styles.navLinks}>
          <a href="#about" style={styles.link}>About</a>
          <a href="#skills" style={styles.link}>Skills</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroBox}>

          {/* FULL BODY IMAGE */}
          <img
            src="https://scontent.fmnl8-3.fna.fbcdn.net/v/t39.30808-6/659198058_1260549116280285_8525356934450822297_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeEWDkEBjXaNzCIR1L2LYE-XmXuZHIy1V6CZe5kcjLVXoBieSQgecIToTRyo_ihCySoFmnSy8Skn-SeqcncmpbBT&_nc_ohc=6U9PNghbUwQQ7kNvwFbBAf9&_nc_oc=AdqFaHX8GcUQDWT2_5XeKaLokiSldkTmDKeKM1JRY9D-2wl9Y69Ytt49iGdM-1XHmhg&_nc_zt=23&_nc_ht=scontent.fmnl8-3.fna&_nc_gid=1ljeNsdzsXjNhwOMpHGcNQ&_nc_ss=7b2a8&oh=00_Af7zQNsO7KJ5RIaBDsPmwRgesFQ_Kj92BGQIobDgvvcDpw&oe=6A0F13F1"
            alt="Profile"
            style={styles.profilePic}
          />

          <h1 style={styles.heroTitle}>
            Hi, I’m <span style={styles.neon}>Jemar</span>
          </h1>

          <p style={styles.heroText}>
            React Developer from the Philippines 🇵🇭  
            I build modern, fast, and interactive web applications.
          </p>

          <div style={styles.badges}>
            <span style={styles.badge}>⚡ Fast UI</span>
            <span style={styles.badge}>💎 Clean Design</span>
            <span style={styles.badge}>🚀 Full Stack Ready</span>
          </div>

          <a href="#projects" style={styles.button}>
            🚀 View My Work
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <h2 style={styles.title}>ABOUT ME</h2>

        <div style={styles.card}>
          <p>
            I’m a frontend developer passionate about building clean,
            modern, and responsive applications using React and JavaScript.
          </p>

          <p>
            I focus on UI/UX, performance, and creating smooth user experiences.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={styles.sectionAlt}>
        <h2 style={styles.title}>SKILLS</h2>

        <div style={styles.grid}>
          {["React", "JavaScript", "HTML", "CSS", "Node.js", "Supabase", "Git", "UI Design"].map(
            (skill) => (
              <div key={skill} style={styles.skillCard}>
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.title}>PROJECTS</h2>

        <div style={styles.grid}>
          <div style={styles.projectCard}>
            <h3>⚡ Reaction Game</h3>
            <p>Fast reaction leaderboard app with scoring system.</p>
          </div>

          <div style={styles.projectCard}>
            <h3>🍔 Food App</h3>
            <p>Modern UI food ordering system with clean UX flow.</p>
          </div>

          <div style={styles.projectCard}>
            <h3>🎓 Student System</h3>
            <p>CRUD system with database integration and authentication.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.sectionAlt}>
        <h2 style={styles.title}>CONTACT</h2>

        <div style={styles.contactBox}>
          <input placeholder="Your Name" style={styles.input} />
          <input placeholder="Your Email" style={styles.input} />
          <textarea placeholder="Your Message" style={styles.textarea} />

          <button style={styles.button2}>Send Message</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 Jemar Dev • Built with React ⚡
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    fontFamily: "Arial",
    background: "#F4F7FF",
    color: "#111",
    minHeight: "100vh",
  },

  gridBg: {
    position: "fixed",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
    backgroundSize: "50px 50px",
    opacity: 0.4,
    zIndex: -1,
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 50px",
    position: "sticky",
    top: 0,
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0,0,0,0.08)",
  },

  logo: {
    fontWeight: "bold",
    color: "#00bcd4",
  },

  navLinks: {
    display: "flex",
    gap: "20px",
  },

  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  },

  hero: {
    padding: "100px 20px",
    display: "flex",
    justifyContent: "center",
  },

  heroBox: {
    textAlign: "center",
    maxWidth: "700px",
  },

  profilePic: {
    width: "240px",
    height: "340px",
    objectFit: "cover",
    objectPosition: "top",
    borderRadius: "18px",
    border: "4px solid #00bcd4",
    boxShadow: "0 15px 35px rgba(0,188,212,0.25)",
    marginBottom: "20px",
  },

  heroTitle: {
    fontSize: "48px",
    fontWeight: "900",
  },

  heroText: {
    fontSize: "18px",
    opacity: 0.8,
    marginTop: "10px",
  },

  neon: {
    color: "#00bcd4",
  },

  badges: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  badge: {
    padding: "6px 12px",
    borderRadius: "20px",
    background: "rgba(0,188,212,0.1)",
    border: "1px solid rgba(0,188,212,0.3)",
    fontSize: "12px",
  },

  button: {
    display: "inline-block",
    marginTop: "20px",
    padding: "12px 24px",
    background: "#00bcd4",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  section: {
    padding: "80px 20px",
    textAlign: "center",
  },

  sectionAlt: {
    padding: "80px 20px",
    background: "#fff",
    textAlign: "center",
  },

  title: {
    fontSize: "26px",
    marginBottom: "30px",
    color: "#00bcd4",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    maxWidth: "1000px",
    margin: "auto",
  },

  card: {
    padding: "20px",
    borderRadius: "10px",
    background: "#fff",
    border: "1px solid #ddd",
  },

  skillCard: {
    padding: "18px",
    borderRadius: "10px",
    background: "rgba(0,188,212,0.08)",
    border: "1px solid rgba(0,188,212,0.2)",
  },

  projectCard: {
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    border: "1px solid #ddd",
  },

  contactBox: {
    maxWidth: "500px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  textarea: {
    padding: "12px",
    height: "120px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  button2: {
    padding: "12px",
    background: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    opacity: 0.6,
  },
};