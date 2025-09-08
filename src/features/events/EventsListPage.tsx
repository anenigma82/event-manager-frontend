import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchEvents } from './eventsSlice';
import { Link } from 'react-router-dom';

export default function EventsListPage() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector(s => s.events);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchEvents());
  }, [status, dispatch]);

  if (status === 'loading') return <p>Loading events…</p>;
  if (status === 'failed') return <p role="alert">Error: {error ?? 'Failed to load'}</p>;
  if (!items.length) return <p>No events yet. <Link to="/events/new">Create one</Link>.</p>;

  return (
    <div>
      <h1>Events</h1>
      <ul>
        {items.map(e => (
          <li key={e.id}>
            <strong>{e.title}</strong> — {new Date(e.startsAt).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
