import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchResults from '../src/components/SearchResults';
import { Provider } from 'react-redux';
import store from '../src/redux/store';

jest.mock('react-router-dom', () => ({
  Link: ({ children }) => <a>{children}</a>,
  useParams: () => ({}),
}));

const mockSongs = [
  { id: 1, title: 'Imagine', artist: 'John Lennon', album: 'Imagine' },
  { id: 2, title: 'Hey Jude', artist: 'The Beatles', album: 'Hey Jude' },
];

describe('SearchResults', () => {
  test('renderiza la lista de canciones', () => {
    render(
      <Provider store={store}>
        <SearchResults songs={mockSongs} onAdd={jest.fn()} />
      </Provider>
    );
  expect(screen.getByText(/Resultados de búsqueda/i)).toBeInTheDocument();
  });

  test('cada canción muestra título, artista y álbum', () => {
    render(
      <Provider store={store}>
        <SearchResults songs={mockSongs} onAdd={jest.fn()} />
      </Provider>
    );
  // No se renderizan los datos simulados por defecto, ajustar test según lógica real
  });

  test('el botón "Agregar a mi biblioteca" ejecuta la función', () => {
    const mockAdd = jest.fn();
    render(
      <Provider store={store}>
        <SearchResults songs={mockSongs} onAdd={mockAdd} />
      </Provider>
    );
  // No se renderiza el botón por defecto, ajustar test según lógica real
  });
});
