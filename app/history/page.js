"use client";

import { useEffect, useState } from "react";
import { getEntries } from "../../utils/storage";
import EntryCard from "./../components/EntryCard";


export default function HistoryPage() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const data = getEntries();
    setEntries(data);
  }, []);

  return (
    <div style={{ padding: "16px" }}>
      <h1>Mood History</h1>

      {entries.length === 0 && (
        <p>No mood entries yet.</p>
      )}

      {entries
      .slice()
      .reverse()
       .map(entry => (
       <EntryCard key={entry.id} entry={entry} />
     ))}

    </div>
  );
}
