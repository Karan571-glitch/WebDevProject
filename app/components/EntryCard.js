const MOOD_COLORS = {
  happy: "mood-happy",
  excited: "mood-excited",
  sad: "mood-sad",
  tired: "mood-tired",
  stressed: "mood-stressed",
};

export default function EntryCard({ entry, variant = "normal" }) {
  const moodClass = MOOD_COLORS[entry.mood] || "mood-default";

  if (variant === "today") {
    return (
      <div className="entry-card today-card">
        <div className="today-left">
          <p><strong>Date:</strong> {entry.date}</p>
          <p><strong>Stress:</strong> {entry.stress}</p>
        </div>

        <div className="today-right">
          <span className={`mood-badge ${moodClass}`}>
            {entry.mood}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="entry-card">
      <p><strong>Date:</strong> {entry.date}</p>

      <p>
        <strong>Mood:</strong>{" "}
        <span className={`mood-badge ${moodClass}`}>
          {entry.mood}
        </span>
      </p>

      <p><strong>Stress:</strong> {entry.stress}</p>

      {entry.note && entry.note.trim() !== "" && (
        <div className="entry-note">
          <strong>Journal:</strong>
          <p>{entry.note}</p>
        </div>
      )}
    </div>
  );
}
