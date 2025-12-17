"use client";

export default function MoodSelector({ value, onChange }) {
  const moods = [
    { key: "happy", label: "Happy", bg: "#DCFCE7", active: "#22C55E" },
    { key: "sad", label: "Sad", bg: "#F3E8FF", active: "#8B5CF6" },
    { key: "tired", label: "Tired", bg: "#E5E7EB", active: "#6B7280" },
    { key: "stressed", label: "Stressed", bg: "#FEE2E2", active: "#EF4444" },
    { key: "excited", label: "Excited", bg: "#FFEDD5", active: "#F97316" },
  ];

  return (
    <div>
      <label style={styles.label}>Select your mood</label>

      <div style={styles.container}>
        {moods.map((mood) => {
          const isActive = value === mood.key;

          return (
            <button
              key={mood.key}
              type="button"
              onClick={() => onChange(mood.key)}
              style={{
                ...styles.moodButton,
                backgroundColor: isActive ? mood.active : mood.bg,
                color: isActive ? "#FFFFFF" : "#1F2937",
                boxShadow: isActive
                  ? "0 8px 18px rgba(0,0,0,0.18)"
                  : "none",
                transform: isActive ? "translateY(-1px)" : "none",
              }}
            >
              {mood.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  label: {
    fontWeight: "600",
    marginBottom: "10px",
    display: "block",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",  
    gap: "14px",
    marginBottom: "22px",
  },

  moodButton: {
    padding: "14px 0",
    borderRadius: "14px",
    border: "1px solid #E5E7EB",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500",
    transition: "all 0.15s ease",
  },
};
