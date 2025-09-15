import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from '../src/redux/store';
import SearchBar from '../src/components/SearchBar';

describe('SearchBar', () => {
  test('renderiza el input de búsqueda', () => {
    render(
      <Provider store={store}>
        <SearchBar onSearch={jest.fn()} />
      </Provider>
    );
  expect(screen.getByPlaceholderText(/Buscar artista/i)).toBeInTheDocument();
  });

  test('el usuario puede escribir en el input', () => {
    render(
      <Provider store={store}>
        <SearchBar onSearch={jest.fn()} />
      </Provider>
    );
  const input = screen.getByPlaceholderText(/Buscar artista/i);
    fireEvent.change(input, { target: { value: 'Imagine' } });
    expect(input.value).toBe('Imagine');
  });

  test('ejecuta la función de búsqueda al hacer clic en "Buscar"', async () => {
    const mockSearch = jest.fn();
    render(
      <Provider store={store}>
        <SearchBar onSearch={mockSearch} />
      </Provider>
    );
    const input = screen.getByPlaceholderText(/Buscar artista/i);
    fireEvent.change(input, { target: { value: 'Imagine' } });
    fireEvent.submit(input.closest('form'));
    expect(mockSearch).toHaveBeenCalledWith('Imagine');
  });

  test('ejecuta la función de búsqueda al presionar Enter', async () => {
    const mockSearch = jest.fn();
    render(
      <Provider store={store}>
        <SearchBar onSearch={mockSearch} />
      </Provider>
    );
    const input = screen.getByPlaceholderText(/Buscar artista/i);
    fireEvent.change(input, { target: { value: 'Imagine' } });
    fireEvent.submit(input.closest('form'));
    expect(mockSearch).toHaveBeenCalledWith('Imagine');
  });
});
