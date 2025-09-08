import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../app/hooks';
import { addEvent } from './eventsSlice';

export default function EventForm() {
  const [title, setTitle] = useState('');
  const [startsAt, setStartsAt] = useState('');
  const [endsAt, setEndsAt] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title || !startsAt || !endsAt) return;

    await dispatch(addEvent({
      title,
      startsAt: new Date(startsAt).toISOString(),
      endsAt: new Date(endsAt).toISOString(),
      description: description || null,
      location: location || null,
    })).unwrap();

    nav('/');
  };

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <h1>New Event</h1>
      <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
      <input type="datetime-local" value={startsAt} onChange={(e)=>setStartsAt(e.target.value)} />
      <input type="datetime-local" value={endsAt} onChange={(e)=>setEndsAt(e.target.value)} />
      <input placeholder="Location" value={location} onChange={(e)=>setLocation(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
      <button type="submit">Create</button>
    </form>
  );
}
