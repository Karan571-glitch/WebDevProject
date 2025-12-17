"use client";

import { useState } from "react";
import { addEntry } from "../../utils/storage";
import MoodSelector from "../components/MoodSelector";
import StressSlider from "../components/StressSlider";
import JournalInput from "../components/JournalInput";

export default function AddEntryPage() {
  const [mood, setMood] = useState("");
  const [stress, setStress] = useState(5);
  const [note, setNote] = useState("");

  function handleSave() {
    if (!mood) {
      alert("Please select a mood");
      return;
    }

    addEntry({
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      mood,
      stress,
      note,
    });

    alert("Mood entry saved!");
    setMood("");
    setStress(5);
    setNote("");
  }

  return (
    <div className="main-container">
      <h1 className="center-title">Add Mood Entry</h1>

      <div className="card add-entry-card">
        <MoodSelector value={mood} onChange={setMood} />

        <div className="form-group">
          <StressSlider value={stress} onChange={setStress} />
        </div>

        <div className="form-group">
          <JournalInput
            value={note}
            onChange={setNote}
            placeholder="Write how you felt today..."
          />
        </div>

    
        <div className="save-row">
          <button className="primary-btn" onClick={handleSave}>
            Save Entry
          </button>
        </div>
      </div>
    </div>
  );
}
