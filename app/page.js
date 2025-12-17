"use client";

import { useEffect, useState } from "react";
import { getEntries, getTodayEntry } from "../utils/storage";
import EntryCard from "./components/EntryCard";
import Link from "next/link";

export default function DashboardPage() {
  const [entries, setEntries] = useState([]);
  const [todayEntry, setTodayEntry] = useState(null);

  useEffect(() => {
    const allEntries = getEntries();
    setEntries(allEntries);

    const today = getTodayEntry();
    setTodayEntry(today);
  }, []);

  return (
    <div className="main-container">
      <h1 className="page-title">MoodNest</h1>

      <div className="card">
        <h2 className="section-title">Today</h2>

        {todayEntry ? (
          <EntryCard entry={todayEntry} variant="today" />
        ) : (
          <p>No entry for today.</p>
        )}

        <div style={{ marginTop: "12px" }}>
          <Link href="/add-entry" className="secondary-btn">
            Add Today’s Mood
          </Link>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Recent Entries</h2>

        {entries.length === 0 && <p>No entries yet.</p>}

        <div className="grid">
          {entries
            .slice(-3)
            .reverse()
            .map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
        </div>
      </div>
    </div>
  );
}
