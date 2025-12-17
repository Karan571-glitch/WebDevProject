export default function StressSlider({ value, onChange }) {
  return (
    <div>
      <label>Stress Level: {value}</label>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
