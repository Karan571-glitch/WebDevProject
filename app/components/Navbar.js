import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>MoodNest</div>

      <div style={styles.links}>
        <Link href="/" style={styles.link}>Dashboard</Link>
        <Link href="/add-entry" style={styles.link}>Add Entry</Link>
        <Link href="/history" style={styles.link}>History</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "#3F1D2B",     
    padding: "14px 28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 24px rgba(63, 29, 43, 0.3)",
  },

  brand: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#FCE7F3",                
  },

  links: {
    display: "flex",
    gap: "18px",
  },

  link: {
    color: "#FBCFE8",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.15s ease",
  },
};
