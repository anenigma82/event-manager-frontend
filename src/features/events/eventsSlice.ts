import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Event } from '../../types';
import * as api from '../../api/mock';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

type EventsState = {
  items: Event[];
  status: Status;
  error: string | null;
};

const initialState: EventsState = { items: [], status: 'idle', error: null };

export const fetchEvents = createAsyncThunk('events/fetch', async () => {
  const data = await api.listEvents();
  return data;
});

export const addEvent = createAsyncThunk(
  'events/add',
  async (payload: Omit<Event, 'id' | 'ownerId'>) => {
    const data = await api.createEvent(payload);
    return data;
  }
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    reset(state) {
      state.items = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchEvents.pending, (s) => { s.status = 'loading'; s.error = null; });
    b.addCase(fetchEvents.fulfilled, (s, a: PayloadAction<Event[]>) => {
      s.status = 'succeeded'; s.items = a.payload;
    });
    b.addCase(fetchEvents.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message ?? 'Failed to load events'; });

    b.addCase(addEvent.pending, (s) => { s.status = 'loading'; });
    b.addCase(addEvent.fulfilled, (s, a: PayloadAction<Event>) => {
      s.status = 'succeeded'; s.items.push(a.payload);
    });
    b.addCase(addEvent.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message ?? 'Failed to create event'; });
  },
});

export const { reset } = eventsSlice.actions;
export default eventsSlice.reducer;
