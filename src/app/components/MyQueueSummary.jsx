'use client';
export default function MyQueueSummary({ queued = [], onRemove, onClear }) {
  return (
    <div className="border rounded p-4 sticky top-6 bg-white">
      <h3 className="text-lg font-semibold mb-2">My Queue</h3>
      <p className="text-sm text-gray-600 mb-3">Tickets in queue: <strong>{queued.length}</strong></p>

      {queued.length === 0 ? (
        <p className="text-sm text-gray-500">No tickets queued.</p>
      ) : (
        <ul className="space-y-2 mb-3">
          {queued.map(t => (
            <li key={t.id} className="flex justify-between items-center">
              <span className="text-sm">{t.title}</span>
              <button
                onClick={() => onRemove(t.id)}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-2">
        <button onClick={onClear} className="px-3 py-1 bg-red-500 text-white rounded">Clear Queue</button>
      </div>
    </div>
  );
}