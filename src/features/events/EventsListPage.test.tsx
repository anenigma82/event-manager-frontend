// src/features/events/EventsListPage.test.tsx
import { Provider } from 'react-redux';
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import eventsReducer from './eventsSlice';
import EventsListPage from './EventsListPage';

const rootReducer = combineReducers({
  events: eventsReducer,
});

type RootState = ReturnType<typeof rootReducer>;

// small helper for tests
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

function renderWithStore(preloadedState?: DeepPartial<RootState>) {
  const store = configureStore({
    reducer: rootReducer,
    // tests only: cast looseness is fine here
    preloadedState: preloadedState as any,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <EventsListPage />
      </MemoryRouter>
    </Provider>
  );
}

test('renders empty state', () => {
  renderWithStore({
    events: { items: [], status: 'succeeded', error: null }, // match your EventsState shape
  });
  expect(screen.getByText(/No events yet/i)).toBeInTheDocument();
});

test('renders list', () => {
  renderWithStore({
    events: {
      status: 'succeeded',
      error: null,
      items: [
        {
          id: 1,
          ownerId: 1,
          title: 'Kickoff',
          startsAt: '2025-01-01T00:00:00.000Z',
          endsAt: '2025-01-01T01:00:00.000Z',
          description: null,
          location: 'A',
        },
      ],
    },
  });
  expect(screen.getByText(/Kickoff/)).toBeInTheDocument();
});
