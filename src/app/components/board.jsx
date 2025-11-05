'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [search, setSearch] = useState('');
  // queue: map of ticketId -> true
  const [queue, setQueue] = useState({});

  const mountedRef = useRef(true);
  const updateTimeoutRef = useRef(null);

  // Fetch tickets on mount
  useEffect(() => {
    mountedRef.current = true;
    async function fetchTickets() {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch('/api/tickets');
        if (!res.ok) throw new Error('Network response not ok');
        const data = await res.json();
        // ensure immutability and stable objects
        setTickets(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    }
    fetchTickets();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Live updates: recursive timeout to pick a random ticket and change status or priority
  useEffect(() => {
    mountedRef.current = true;

    function scheduleNext() {
      // next in 6-10 seconds
      const nextMs = 6000 + Math.floor(Math.random() * 4000); // 6000..9999
      updateTimeoutRef.current = setTimeout(() => {
        setTickets(prev => {
          if (!prev || prev.length === 0) return prev;

          const idx = Math.floor(Math.random() * prev.length);
          const item = prev[idx];
          if (!item) return prev;

          // possible realistic transitions
          const statusTransitions = {
            Open: 'In Progress',
            'In Progress': 'Resolved',
            'On Hold': 'In Progress',
            Resolved: 'Resolved' // resolved stays resolved
          };
          const priorityTransitions = {
            Low: 'Medium',
            Medium: 'High',
            High: 'Critical',
            Critical: 'Critical'
          };

          // decide whether to change status or priority (50/50)
          const changeType = Math.random() < 0.5 ? 'status' : 'priority';

          const newItem = { ...item }; // copy
          const nowISO = new Date().toISOString();

          if (changeType === 'status') {
            newItem.status = statusTransitions[item.status] || item.status;
            newItem.updatedAt = nowISO;
          } else {
            newItem.priority = priorityTransitions[item.priority] || item.priority;
            newItem.updatedAt = nowISO;
          }

          // return new array with replacement (immutable)
          const newArr = prev.map((t, i) => (i === idx ? newItem : t));
          return newArr;
        });

        if (mountedRef.current) scheduleNext();
      }, nextMs);
    }

    scheduleNext();
    return () => {
      mountedRef.current = false;
      if (updateTimeoutRef.current) clearTimeout(updateTimeoutRef.current);
    };
  }, []);

  // Derived visibleTickets from tickets, filters, search
  const visibleTickets = tickets.filter(ticket => {
    // status filter
    if (filters.status !== 'All' && ticket.status !== filters.status) return false;
    // priority filter
    if (filters.priority !== 'All' && ticket.priority !== filters.priority) return false;
    // search (title or description), case-insensitive
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      const inTitle = ticket.title.toLowerCase().includes(q);
      const inDesc = ticket.description.toLowerCase().includes(q);
      if (!inTitle && !inDesc) return false;
    }
    return true;
  });

  // Add to queue
  const addToQueue = useCallback((ticketId) => {
    setQueue(prev => {
      if (prev[ticketId]) return prev; // already present
      return { ...prev, [ticketId]: true };
    });
  }, []);

  const removeFromQueue = useCallback((ticketId) => {
    setQueue(prev => {
      if (!prev[ticketId]) return prev;
      const copy = { ...prev };
      delete copy[ticketId];
      return copy;
    });
  }, []);

  const clearQueue = useCallback(() => setQueue({}), []);

  // ticket objects for queued tickets (for titles list)
  const queuedTicketObjects = Object.keys(queue)
    .map(id => tickets.find(t => t.id === id))
    .filter(Boolean);

  // Priority: loading -> error -> isEmpty
  if (loading) return <StatusMessage status="loading" />;
  if (error) return <StatusMessage status="error" />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3">
        <div className="flex flex-col md:flex-row gap-4 mb-4 items-start">
          <StatusFilter value={filters.status} onChange={(val) => setFilters(prev => ({ ...prev, status: val }))} />
          <PriorityFilter value={filters.priority} onChange={(val) => setFilters(prev => ({ ...prev, priority: val }))} />
          <SearchBox value={search} onChange={setSearch} />
        </div>

        {visibleTickets.length === 0 ? (
          <StatusMessage status="empty" />
        ) : (
          <TicketList tickets={visibleTickets} onAddToQueue={addToQueue} queueMap={queue} />
        )}
      </div>

      <aside className="lg:col-span-1">
        <MyQueueSummary
          queued={queuedTicketObjects}
          onRemove={removeFromQueue}
          onClear={clearQueue}
        />
      </aside>
    </div>
  );
}