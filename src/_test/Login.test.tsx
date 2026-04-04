import { render, screen, fireEvent } from '@testing-library/react';
import Login from '../Components/Login';
import userEvent from '@testing-library/user-event';

describe('Login component', () => {
  it('renders login form', async () => {
    render(<Login handleLoginClose={() => {}} setLogin={() => {}} setIsLoggedIn={() => {}} setAlert={() => {}} />);
    const input = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('password');
    const button = screen.getByRole("button", { name: /login/i });
    await userEvent.type(input, 'test');
    await userEvent.type(passwordInput, 'test');
    expect(input).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

    it('shows validation errors', async () => {
    render(<Login handleLoginClose={() => {}} setLogin={() => {}} setIsLoggedIn={() => {}} setAlert={() => {}} />);
    const button = screen.getByRole("button", { name: /login/i });
    fireEvent.click(button);
    expect(await screen.findByText('Valid email is required')).toBeInTheDocument();
    expect(await screen.findByText('Password must be at least 6 characters')).toBeInTheDocument();
  });

});
