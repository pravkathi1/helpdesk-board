'use client';
export default function PriorityFilter({ value, onChange }) {
  const options = ['All', 'Low', 'Medium', 'High', 'Critical'];
  return (
    <label className="flex flex-col">
      <span className="text-sm font-medium">Priority</span>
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
