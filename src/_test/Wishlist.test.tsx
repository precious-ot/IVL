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

describe('Wishlist Page', () => {
  it('renders wishlist hero section', () => {
    render(
      <BrowserRouter>
        <Wishlist />
      </BrowserRouter>
    );
    expect(screen.getByText(/Your Wishlist/i)).toBeInTheDocument();
    expect(screen.getByText(/Your curated collection of favorite items/i)).toBeInTheDocument();
  });

  it('shows empty wishlist message', () => {
    render(
      <BrowserRouter>
        <Wishlist />
      </BrowserRouter>
    );
    expect(screen.getByText(/Your Wishlist is Empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Start adding items to your wishlist/i)).toBeInTheDocument();
    expect(screen.getByText(/Continue Shopping/i)).toBeInTheDocument();
    expect(screen.getByText(/Back Home/i)).toBeInTheDocument();
  });
});
