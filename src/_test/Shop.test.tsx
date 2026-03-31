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

jest.mock('../data/product', () => ({
  products: [
    { id: 1, name: 'Test Product 1', category: 'Top', price: 10 },
    { id: 2, name: 'Test Product 2', category: 'Kit', price: 20 },
    { id: 3, name: 'Another Product', category: 'Shoe', price: 30 },
  ]
}));

describe('Shop Page', () => {
  it('renders hero section and search', () => {
    render(
      <BrowserRouter>
        <Shop />
      </BrowserRouter>
    );
    expect(screen.getByText(/Discover Our Collection/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Search by product name/i)).toBeInTheDocument();
  });

  it('filters products by search', () => {
    render(
      <BrowserRouter>
        <Shop />
      </BrowserRouter>
    );
    const input = screen.getByPlaceholderText(/Search by product name/i);
    fireEvent.change(input, { target: { value: 'Test Product 1' } });
    expect(screen.getByText(/Test Product 1/i)).toBeInTheDocument();
    expect(screen.queryByText(/Test Product 2/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Another Product/i)).not.toBeInTheDocument();
  });
});
