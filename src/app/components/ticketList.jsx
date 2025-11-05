'use client';
import TicketCard from './TicketCard';

export default function TicketList({ tickets, onAddToQueue, queueMap }) {
  return (
    <div className="space-y-4">
      {tickets.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onAdd={() => onAddToQueue(ticket.id)}
          isQueued={Boolean(queueMap[ticket.id])}
        />
      ))}
    </div>
  );
}
