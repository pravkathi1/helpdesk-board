'use client';
export default function StatusFilter({ value, onChange }) {
  const options = ['All', 'Open', 'In Progress', 'On Hold', 'Resolved'];
  return (
    <label className="flex flex-col">
      <span className="text-sm font-medium">Status</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 border rounded p-2"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </label>
  );
}
