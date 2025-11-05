'use client';
export default function SearchBox({ value, onChange }) {
  return (
    <label className="flex-1">
      <span className="text-sm font-medium">Search</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search title or description..."
        className="mt-1 w-full border rounded p-2"
      />
    </label>
  );
}
