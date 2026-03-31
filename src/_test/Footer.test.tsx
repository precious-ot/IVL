import { render, screen } from '@testing-library/react';
import Footer from '../Components/Footer';
import { BrowserRouter } from 'react-router-dom';

describe('Footer', () => {
  it('renders brand name', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('IVL')).toBeInTheDocument();
  });

  it('renders About Us section', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText(/About Us/i)).toBeInTheDocument();
    expect(screen.getByText(/Essence is where passion meets performance/i)).toBeInTheDocument();
    expect(screen.getByText(/Learn more/i)).toBeInTheDocument();
  });

  it('renders main menu links', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText(/Home/i)).toBeInTheDocument();
    expect(screen.getByText(/Shop/i)).toBeInTheDocument();
    expect(screen.getByText(/About/i)).toBeInTheDocument();
    expect(screen.getByText(/Checkout/i)).toBeInTheDocument();
    expect(screen.getByText(/Contact/i)).toBeInTheDocument();
  });

  it('renders collections links', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText(/Tops/i)).toBeInTheDocument();
    expect(screen.getByText(/Leggings/i)).toBeInTheDocument();
    expect(screen.getByText(/Kits/i)).toBeInTheDocument();
    expect(screen.getByText(/Shoes/i)).toBeInTheDocument();
  });

  it('renders copyright and policy links', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
    expect(screen.getByText(/Privacy Policy/i)).toBeInTheDocument();
    expect(screen.getByText(/Terms of Service/i)).toBeInTheDocument();
    expect(screen.getByText(/Cookie Policy/i)).toBeInTheDocument();
  });
});
