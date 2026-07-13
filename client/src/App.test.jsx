import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import App from './App';
import { AuthProvider } from './context/AuthContext.jsx';

test('renders the home page heading', () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  );
  expect(
    screen.getByText(/Conectamos alimentos/i)
  ).toBeInTheDocument();
});
