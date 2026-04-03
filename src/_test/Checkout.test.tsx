import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Checkout from '../Checkout';

jest.mock('./ShopComponent/hooks/useStore', () => ({
  useStore: () => ({
    cart: [],
    wishlist: [],
    clearCart: jest.fn(),
    removeFromCart: jest.fn(),
    subtotal: 0,
    updateQuantity: jest.fn(),
  }),
}));

describe('Checkout', () => {
  it('renders the component', () => {
    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );

    expect(screen.getByText('Checkout')).toBeInTheDocument();
    expect(screen.getByText('Cart Items')).toBeInTheDocument();
    expect(screen.getByText('Subtotal: $0')).toBeInTheDocument();
    // Add more assertions here for other elements rendered by the component
  });

  it('handles form submission', async () => {
    const mockSubmit = jest.fn();
    jest.mock('./ShopComponent/hooks/useStore', () => ({
      useStore: () => ({
        cart: [
          {
            id: 1,
            name: 'Product 1',
            price: 10,
            quantity: 2,
          },
        ],
        wishlist: [],
        clearCart: mockSubmit,
        removeFromCart: jest.fn(),
        subtotal: 20,
        updateQuantity: jest.fn(),
      }),
    }));

    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );

    const form = screen.getByRole('form');
    fireEvent.submit(form);

    await screen.findByText('Form submitted');
    expect(mockSubmit).toHaveBeenCalledTimes(1);
  });

  it('clears the cart on form submission', async () => {
    const mockClearCart = jest.fn();
    jest.mock('./ShopComponent/hooks/useStore', () => ({
      useStore: () => ({
        cart: [
          {
            id: 1,
            name: 'Product 1',
            price: 10,
            quantity: 2,
          },
        ],
        wishlist: [],
        clearCart: mockClearCart,
        removeFromCart: jest.fn(),
        subtotal: 20,
        updateQuantity: jest.fn(),
      }),
    }));

    render(
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    );

    const form = screen.getByRole('form');
    fireEvent.submit(form);
    expect(mockClearCart).toHaveBeenCalledTimes(1);
    });
  });
  