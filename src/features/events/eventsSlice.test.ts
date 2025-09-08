import reducer, { fetchEvents } from './eventsSlice';
import type { Event } from '../../types';

test('initial state', () => {
  const s = reducer(undefined, { type: '@@INIT' });
  expect(s.status).toBe('idle');
  expect(s.items).toEqual([]);
});

test('fulfilled fetch stores items', () => {
  const items: Event[] = [
    { id:1, ownerId:1, title:'A', startsAt:'2025-01-01', endsAt:'2025-01-01', description:null, location:null }
  ];
  const s = reducer(undefined, { type: fetchEvents.fulfilled.type, payload: items });
  expect(s.status).toBe('succeeded');
  expect(s.items.length).toBe(1);
});
