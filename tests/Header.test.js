import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../src/components/Header';

describe('Header', () => {
  test('muestra el título de la aplicación', () => {
    render(<Header />);
    expect(screen.getByText(/Biblioteca Musical/i)).toBeInTheDocument();
  });

  test('no muestra contenido adicional', () => {
    render(<Header />);
    expect(screen.queryByTestId('extra-content')).not.toBeInTheDocument();
  });
});
