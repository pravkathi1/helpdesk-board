'use client';
export default function TicketCard({ ticket, onAdd, isQueued }) {
  return (
    <div className="border rounded p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{ticket.title}</h3>
          <p className="text-sm text-gray-600">{ticket.description}</p>
          <div className="mt-2 text-sm flex flex-wrap gap-3">
            <span className="px-2 py-1 bg-gray-100 rounded">Priority: <strong className="ml-1">{ticket.priority}</strong></span>
            <span className="px-2 py-1 bg-gray-100 rounded">Status: <strong className="ml-1">{ticket.status}</strong></span>
            <span className="px-2 py-1 bg-gray-100 rounded">Assignee: <strong className="ml-1">{ticket.assignee}</strong></span>
            <span className="px-2 py-1 bg-gray-100 rounded">Updated: <strong className="ml-1">{new Date(ticket.updatedAt).toLocaleString()}</strong></span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            onClick={onAdd}
            disabled={isQueued}
            className={`px-3 py-1 rounded ${isQueued ? 'bg-gray-300 text-gray-700 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            {isQueued ? 'Queued' : 'Add to My Queue'}
          </button>
          {isQueued && <p className="text-xs text-gray-500">Already in queue</p>}
        </div>
      </div>
    </div>
  );
}
