import { render, screen, fireEvent } from '@testing-library/react';
import Shop from '../Shop';
import { BrowserRouter } from 'react-router-dom';

jest.mock('../ShopComponent/hooks/useStore', () => ({
  useStore: () => ({
    cart: [],
    wishlist: [],
    addToCart: jest.fn(),
    toggleWishlist: jest.fn(),
    subtotal: 0,
    removeFromCart: jest.fn(),
    updateQuantity: jest.fn(),
    clearCart: jest.fn(),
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

jest.mock('../data/product', () => ({
  products: [
    { id: 1, name: 'Test Product 1', category: 'Top', price: 10 },
    { id: 2, name: 'Test Product 2', category: 'Kit', price: 20 },
    { id: 3, name: 'Another Product', category: 'Shoe', price: 30 },
  ]
}));

describe('Shop Page', () => {
  it('renders hero section and search', () => {
    render(<Shop />);
    expect(screen.getByText(/Discover Our Collection/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Search by product name/i)).toBeInTheDocument();
  });

  it('filters products by search', () => {
    render(<Shop />);
    const input = screen.getByPlaceholderText(/Search by product name/i);
    fireEvent.change(input, { target: { value: 'Test Product 1' } });
    expect(screen.getByText(/Test Product 1/i)).toBeInTheDocument();
    expect(screen.queryByText(/Test Product 2/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Another Product/i)).not.toBeInTheDocument();
  });
});
