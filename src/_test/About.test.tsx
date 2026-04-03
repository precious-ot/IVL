import { render, screen } from '@testing-library/react';
import About from '../About';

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

describe("About", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('renders About Us heading', () => {
    render(<About />);
    expect(screen.getByText(/About Us/i)).toBeInTheDocument();
  });

  it('renders mission section', () => {
    render(<About />);
    expect(screen.getByText(/Our Mission/i)).toBeInTheDocument();
    expect(screen.getByText(/empowering individuals/i)).toBeInTheDocument();
  });

  it('renders achievements section', () => {
    render(<About />);
    expect(screen.getByText(/Our Achievements/i)).toBeInTheDocument();
    expect(screen.getByText(/Happy Customers/i)).toBeInTheDocument();
    expect(screen.getByText(/Products Sold/i)).toBeInTheDocument();
  });

  it('renders story section', () => {
    render(<About />);
    expect(screen.getByText(/Our Story/i)).toBeInTheDocument();
    expect(screen.getByText(/2020 - The Beginning/i)).toBeInTheDocument();
  });

  it('renders impact section', () => {
    render(<About />);
    expect(screen.getByText(/Our Impact & Responsibility/i)).toBeInTheDocument();
    const impactText = screen.getByRole('heading', { name: /sustainability/i });
    expect(impactText).toBeInTheDocument();
    
  });
});