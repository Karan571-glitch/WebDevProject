export default function JournalInput({ value, onChange }) {
  return (
    <div>
      <label>Journal</label>
      <textarea
        rows="4"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
