import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./services/api', () => ({
  __esModule: true,
  baseURL: 'http://127.0.0.1:8000/api/',
  default: {
    get: jest.fn(() => Promise.resolve({ status: 200, data: [] })),
    post: jest.fn(() => Promise.resolve({ status: 200, data: {} })),
  },
}));

test('renders VeloVault landing page hero and navigation', async () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByText(/made for your next move/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /open free account/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /^services$/i })).toBeInTheDocument();
});

test('renders sign in page route', async () => {
  render(
    <MemoryRouter initialEntries={['/signin']}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
});

test('renders registration page with branch selector', async () => {
  render(
    <MemoryRouter initialEntries={['/register']}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByRole('heading', { name: /open your velovault account/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/primary branch/i)).toBeInTheDocument();
});

test('renders customer dashboard overview route', async () => {
  render(
    <MemoryRouter initialEntries={['/customer_dashboard/dashview']}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByText(/total balance/i)).toBeInTheDocument();
  expect(screen.getByText(/recent transactions/i)).toBeInTheDocument();
});
