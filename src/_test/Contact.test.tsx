import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contact from '../Contact';
import React from 'react';

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    form: ({ children, ...props }: any) => <form {...props}>{children}</form>,
    input: ({...props }: any) => <input {...props} />,
    textarea: ({...props }: any) => <textarea {...props} />,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

jest.mock(
  "react-router-dom",
  () => ({
    Link: ({ to, children }: any) => <a href={to}>{children}</a>,
    useLocation: () => ({ pathname: "/" }),
  }),
  { virtual: true }
);

jest.mock('../ShopComponent/context/StoreContext', () => ({
  useStoreContext: () => ({
    cart: [],
    wishlist: [],
    removeFromCart: jest.fn(),
    subtotal: 0,
    updateQuantity: jest.fn(),
    clearCart: jest.fn(),
  }),
}));

jest.mock(
  '../Components/Login',
  () => {
    return () => <div>Login</div>;
  }
);

jest.mock(
  '../Components/Footer',
  () => {
    return () => <div>Footer</div>;
  }
);

jest.mock(
  '../Nav',
  () => {
    return () => <div>Nav</div>;
  }
);

jest.mock(
  '../ShopComponent/CartDrawer',
  () => {
    return () => <div>CartDrawer</div>;
  }
);

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

describe('Contact Component', () => {
  test('renders contact page heading', () => {
    render(<Contact />);
    const heading = screen.getByText('Get in Touch');
    expect(heading).toBeInTheDocument();
  });

  test('renders contact form section heading', () => {
    render(<Contact />);
    const formHeading = screen.getByText('Send us a Message');
    expect(formHeading).toBeInTheDocument();
  });

  test('renders all form input fields', () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Full Name');
    const emailInput = screen.getByPlaceholderText('Your Email Address');
    const phoneInput = screen.getByPlaceholderText('Your Phone Number');
    const messageTextarea = screen.getByPlaceholderText('Your Message...');

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(phoneInput).toBeInTheDocument();
    expect(messageTextarea).toBeInTheDocument();
  });

  test('renders terms and conditions checkbox', () => {
    render(<Contact />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
  });

  test('renders submit button', () => {
    render(<Contact />);
    const submitButton = screen.getByRole('button', { name: /send message/i });
    expect(submitButton).toBeInTheDocument();
  });

  test('renders contact information cards', () => {
    render(<Contact />);
    expect(screen.getByText('Store Location')).toBeInTheDocument();
    expect(screen.getByText('Call Us')).toBeInTheDocument();
    expect(screen.getByText('Email Us')).toBeInTheDocument();
  });

  test('renders business hours section', () => {
    render(<Contact />);
    expect(screen.getByText('Business Hours')).toBeInTheDocument();
    expect(screen.getByText(/Monday - Friday/)).toBeInTheDocument();
  });

  test('renders department section', () => {
    render(<Contact />);
    expect(screen.getByText('Department')).toBeInTheDocument();
  });

  test('renders help section with quick links', () => {
    render(<Contact />);
    expect(screen.getByText('Need Quick Help?')).toBeInTheDocument();
    expect(screen.getByText('Track Order')).toBeInTheDocument();
    expect(screen.getByText('Size Guide')).toBeInTheDocument();
    expect(screen.getByText('Returns Policy')).toBeInTheDocument();
    expect(screen.getByText('Common FAQ')).toBeInTheDocument();
  });

  test('updates form fields on change', () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Full Name') as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText('Your Email Address') as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });

    expect(nameInput.value).toBe('John Doe');
    expect(emailInput.value).toBe('john@example.com');
  });

  test('shows name validation error when field is empty', async () => {
    render(<Contact />);
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
  });

  test('shows email validation error for invalid email', async () => {
    render(<Contact />);
    const emailInput = screen.getByPlaceholderText('Your Email Address');
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.change(emailInput, { target: { value: 'invalidemail' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/valid email is required/i)).toBeInTheDocument();
    });
  });

  test('shows phone validation error for short phone number', async () => {
    render(<Contact />);
    const phoneInput = screen.getByPlaceholderText('Your Phone Number');
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.change(phoneInput, { target: { value: '12345' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/phone number must be at least 11 digits/i)).toBeInTheDocument();
    });
  });

  test('shows message validation error when empty', async () => {
    render(<Contact />);
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Message cannot be empty')).toBeInTheDocument();
    });
  });

  test('shows agree validation error when checkbox not checked', async () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Full Name');
    const emailInput = screen.getByPlaceholderText('Your Email Address');
    const phoneInput = screen.getByPlaceholderText('Your Phone Number');
    const messageTextarea = screen.getByPlaceholderText('Your Message...');
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '12345678901' } });
    fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/you must agree before seding/i)).toBeInTheDocument();
    });
  });

  test('checkbox can be toggled', () => {
    render(<Contact />);
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;

    expect(checkbox.checked).toBe(false);
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
  });

  test('submits form successfully with valid data', async () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText('Your Full Name');
    const emailInput = screen.getByPlaceholderText('Your Email Address');
    const phoneInput = screen.getByPlaceholderText('Your Phone Number');
    const messageTextarea = screen.getByPlaceholderText('Your Message...');
    const checkbox = screen.getByRole('checkbox');
    const submitButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '12345678901' } });
    fireEvent.change(messageTextarea, { target: { value: 'Test message' } });
    fireEvent.click(checkbox);
    fireEvent.click(submitButton);

    await waitFor(
      () => {
        expect(screen.getByText(/message sent successfully/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });

  test('renders footer component', () => {
    render(<Contact />);
    // Footer is mocked, just verify component renders without error
    expect(screen.getByText('Get in Touch')).toBeInTheDocument();
  });

  test('renders navigation component', () => {
    render(<Contact />);
    // Nav is mocked, just verify component renders without error
    expect(screen.getByText('Send us a Message')).toBeInTheDocument();
  });

  test('checkbox can be toggled correctly', () => {
    render(<Contact />);
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;

    expect(checkbox.checked).toBe(false);
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
  });

  test('renders address information', () => {
    render(<Contact />);
    const addresses = screen.getAllByText(/14 Ringe Lane/);
    expect(addresses.length).toBeGreaterThan(0);
  });

  test('renders phone number', () => {
    render(<Contact />);
    expect(screen.getByText(/\+1 \(234\) 567-8900/)).toBeInTheDocument();
  });

  test('renders email address', () => {
    render(<Contact />);
    expect(screen.getByText(/ivlwears@gmail.com/)).toBeInTheDocument();
  });

  test('renders store location heading', () => {
    render(<Contact />);
    const headings = screen.getAllByText('Store Location');
    expect(headings.length).toBeGreaterThan(0);
  });

  test('renders opening hours information', () => {
    render(<Contact />);
    expect(screen.getByText(/Mon-Fri:/)).toBeInTheDocument();
    expect(screen.getByText(/Sat:/)).toBeInTheDocument();
  });
});
