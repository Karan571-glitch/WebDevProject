const STORAGE_KEY = "moodnest_entries";

export function getEntries() {
  if (typeof window === "undefined") {
    return [];
  }

  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}

export function addEntry(entry) {
  const entries = getEntries();

  entries.push(entry);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getTodayEntry() {
  const today = new Date().toISOString().split("T")[0];
  const entries = getEntries();

  return entries.find(entry => entry.date === today);
}


export function deleteEntry(id) {
  const entries = getEntries();

  const updatedEntries = entries.filter(entry => entry.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
}
