import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }) => children,
  Routes: ({ children }) => children,
  Route: () => null,
  Link: ({ children, ...props }) => <a {...props}>{children}</a>,
}));

test('shows the cookie consent dialog for first-time visitors', async () => {
  localStorage.clear();
  render(<App />);
  expect(await screen.findByRole('dialog', { name: 'Cookie consent' })).toBeInTheDocument();
});
