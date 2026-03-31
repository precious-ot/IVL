import { render, screen, fireEvent } from '@testing-library/react';
import CartDrawer from '../ShopComponent/CartDrawer';
import { BrowserRouter } from 'react-router-dom';

describe('CartDrawer', () => {
  const baseProps = {
    cart: [],
    open: true,
    onClose: jest.fn(),
    removeFromCart: jest.fn(),
    updateQuantity: jest.fn(),
    clearCart: jest.fn(),
    subtotal: 0,
    
  };

  it('renders empty cart message', () => {
    render(
      <BrowserRouter>
        <CartDrawer {...baseProps} />
      </BrowserRouter>
    );
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Start shopping to add items/i)).toBeInTheDocument();
    expect(screen.getByText(/Continue Shopping/i)).toBeInTheDocument();
  });

  it('renders cart items and subtotal', () => {
    const cart = [
      { id: 1, name: 'Test Product', price: 10, quantity: 2, image: 'test.jpg', category: 'Top' },
    ];
    render(
      <BrowserRouter>
        <CartDrawer {...baseProps}  subtotal={20} />
      </BrowserRouter>
    );
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    expect(screen.getByText('$10')).toBeInTheDocument();
    expect(screen.getByText('Qty: 2')).toBeInTheDocument();
    expect(screen.getByText(/Subtotal/i)).toBeInTheDocument();
    expect(screen.getByText('$20')).toBeInTheDocument();
    expect(screen.getByText(/Checkout/i)).toBeInTheDocument();
    expect(screen.getByText(/Clear/i)).toBeInTheDocument();
  });
});
