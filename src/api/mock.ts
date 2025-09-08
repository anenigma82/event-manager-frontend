import type { Event } from '../types';

let _id = 3;
const now = new Date();
const iso = (d: Date) => d.toISOString();

const events: Event[] = [
  {
    id: 1,
    ownerId: 1,
    title: 'Kickoff',
    description: 'Project kickoff',
    startsAt: iso(new Date(now.getTime() + 60 * 60 * 1000)),
    endsAt:   iso(new Date(now.getTime() + 2 * 60 * 60 * 1000)),
    location: 'Room A',
  },
  {
    id: 2,
    ownerId: 1,
    title: 'Weekly Sync',
    description: 'Team updates',
    startsAt: iso(new Date(now.getTime() + 24 * 60 * 60 * 1000)),
    endsAt:   iso(new Date(now.getTime() + 25 * 60 * 60 * 1000)),
    location: 'Room B',
  },
];

const delay = (ms = 150) => new Promise(res => setTimeout(res, ms));

export async function listEvents(): Promise<Event[]> {
  await delay();
  return [...events].sort((a,b) => a.startsAt.localeCompare(b.startsAt));
}

export async function createEvent(input: Omit<Event,'id'|'ownerId'> & { ownerId?: number }): Promise<Event> {
  await delay();
  const e: Event = { id: _id++, ownerId: input.ownerId ?? 1, ...input };
  events.push(e);
  return e;
}
