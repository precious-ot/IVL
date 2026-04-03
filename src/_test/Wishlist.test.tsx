import { render, screen } from '@testing-library/react';
import Wishlist from '../Wishlist';
import { BrowserRouter } from 'react-router-dom';

jest.mock('../ShopComponent/hooks/useStore', () => ({
  useStore: () => ({
    cart: [],
    wishlist: [],
    addToCart: jest.fn(),
    toggleWishlist: jest.fn(),
    removeFromCart: jest.fn(),
    updateQuantity: jest.fn(),
    subtotal: 0,
    clearCart: jest.fn(),
    clearWishlist: jest.fn(),
  })
}));
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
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

describe('Wishlist Page', () => {
  it('renders wishlist hero section', () => {
    render(<Wishlist />);
    expect(screen.getByText(/Your Wishlist/i)).toBeInTheDocument();
    expect(screen.getByText(/Your curated collection of favorite items/i)).toBeInTheDocument();
  });

  it('shows empty wishlist message', () => {
    render(<Wishlist />);

    expect(screen.getByText(/Your Wishlist is Empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Start adding items to your wishlist/i)).toBeInTheDocument();
    expect(screen.getByText(/Continue Shopping/i)).toBeInTheDocument();
    expect(screen.getByText(/Back Home/i)).toBeInTheDocument();
  });
});
