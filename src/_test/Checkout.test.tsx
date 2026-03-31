import { render, screen } from '@testing-library/react';
import Checkout from '../Checkout';
import { BrowserRouter } from 'react-router-dom';

jest.mock('../ShopComponent/hooks/useStore', () => ({
  useStore: () => ({
    cart: [],
    wishlist: [],
    clearCart: jest.fn(),
    removeFromCart: jest.fn(),
    shipping: 0,
    updateQuantity: jest.fn(),
    total: 0,
    subtotal: 0,
    discount: 0,
  })
}));

describe('Checkout Page', () => {
  it('renders checkout form fields', () => {
    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );
    expect(screen.getByPlaceholderText(/First Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Last Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Phone/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Country/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Postcode/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/City/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Address/i)).toBeInTheDocument();
  });

  it('renders checkout heading', () => {
    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );
    expect(screen.getByText(/Checkout/i)).toBeInTheDocument();
  });
});
