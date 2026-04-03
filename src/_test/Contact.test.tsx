import { render, screen } from '@testing-library/react';
import Contact from '../Contact';
import { BrowserRouter } from 'react-router-dom';

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

jest.mock('./ShopComponent/hooks/useStore', () => ({
  useStore: () => ({
    cart: [],
    wishlist: [],
    removeFromCart: jest.fn(),
    subtotal: 0,
    updateQuantity: jest.fn(),
    clearCart: jest.fn(),
  }),
}));

jest.mock('./ShopComponent/CartDrawer', () => {
  return function MockCartDrawer() {
    return <div data-testid="cart-drawer">Cart Drawer</div>;
  };
});

jest.mock('./Components/Login', () => {
  return function MockLogin() {
    return <div data-testid="login">Login</div>;
  };
});

jest.mock('./Components/Footer', () => {
  return function MockFooter() {
    return <div data-testid="footer">Footer</div>;
  };
});

jest.mock(
  "react-router",
  () => ({
    Link: ({ to, children }: any) => <a href={to}>{children}</a>,
  }),
  { virtual: true }
);

jest.mock(
  "react-router-dom",
  () => ({
    Link: ({ to, children }: any) => <a href={to}>{children}</a>,
    useLocation: () => ({ pathname: "/" }),
  }),
  { virtual: true }
);

describe('Contact Page', () => {
  it('renders Get in Touch heading', () => {
    render(<Contact />);

    expect(screen.getByText(/Get in Touch/i)).toBeInTheDocument();
  });

  it('renders contact info cards', () => {
    render(<Contact />);
    expect(screen.getByText(/Store Location/i)).toBeInTheDocument();
    expect(screen.getByText(/Call Us/i)).toBeInTheDocument();
    expect(screen.getByText(/Email Us/i)).toBeInTheDocument();
  });

  it('renders business hours', () => {
    render(<Contact />);
    expect(screen.getByText(/Business Hours/i)).toBeInTheDocument();
    expect(screen.getByText(/Monday - Friday/i)).toBeInTheDocument();
    expect(screen.getByText(/9:00 AM - 6:00 PM/i)).toBeInTheDocument();
  });

  it('renders self-service help section', () => {
    render(<Contact />);
    expect(screen.getByText(/Need Quick Help/i)).toBeInTheDocument();
    expect(screen.getByText(/Track Order/i)).toBeInTheDocument();
    expect(screen.getByText(/Size Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Returns Policy/i)).toBeInTheDocument();
    expect(screen.getByText(/Common FAQ/i)).toBeInTheDocument();
  });

  it('renders contact form', () => {
    render(<Contact />);
    expect(screen.getByText(/Send us a Message/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Full Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Email Address/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Phone Number/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Message/i)).toBeInTheDocument();
    expect(screen.getByText(/Send Message/i)).toBeInTheDocument();
  });
});
