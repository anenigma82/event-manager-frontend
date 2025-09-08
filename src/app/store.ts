import { configureStore } from '@reduxjs/toolkit';
import events from '../features/events/eventsSlice';

export const store = configureStore({
    reducer: { events },
    middleware: (gDM) => gDM(),
    devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;