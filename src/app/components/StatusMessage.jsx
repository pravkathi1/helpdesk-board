'use client';
export default function StatusMessage({ status }) {
  const messages = {
    loading: 'Loading…',
    error: 'Unable to load tickets.',
    empty: 'No tickets match your filters.'
  };

  return (
    <div className="p-6 text-center text-gray-600">
      <p>{messages[status] || 'Unknown status'}</p>
    </div>
  );
}
