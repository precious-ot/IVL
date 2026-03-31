import { render, screen } from '@testing-library/react';
import About from '../About';
import { BrowserRouter } from 'react-router-dom';

describe('About Page', () => {
  it('renders About Us heading', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
    expect(screen.getByText(/About Us/i)).toBeInTheDocument();
  });

  it('renders mission section', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
    expect(screen.getByText(/Our Mission/i)).toBeInTheDocument();
    expect(screen.getByText(/empowering individuals/i)).toBeInTheDocument();
  });

  it('renders achievements section', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
    expect(screen.getByText(/Our Achievements/i)).toBeInTheDocument();
    expect(screen.getByText(/Happy Customers/i)).toBeInTheDocument();
    expect(screen.getByText(/Products Sold/i)).toBeInTheDocument();
  });

  it('renders story section', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
    expect(screen.getByText(/Our Story/i)).toBeInTheDocument();
    expect(screen.getByText(/2020 - The Beginning/i)).toBeInTheDocument();
  });

  it('renders impact section', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    );
    expect(screen.getByText(/Our Impact & Responsibility/i)).toBeInTheDocument();
    expect(screen.getByText(/Sustainable Practices/i)).toBeInTheDocument();
  });
});