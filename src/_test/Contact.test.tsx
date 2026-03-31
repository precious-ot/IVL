import { render, screen } from '@testing-library/react';
import Contact from '../Contact';
import { BrowserRouter } from 'react-router-dom';

describe('Contact Page', () => {
  it('renders Get in Touch heading', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByText(/Get in Touch/i)).toBeInTheDocument();
  });

  it('renders contact info cards', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByText(/Store Location/i)).toBeInTheDocument();
    expect(screen.getByText(/Call Us/i)).toBeInTheDocument();
    expect(screen.getByText(/Email Us/i)).toBeInTheDocument();
  });

  it('renders business hours', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByText(/Business Hours/i)).toBeInTheDocument();
    expect(screen.getByText(/Monday - Friday/i)).toBeInTheDocument();
    expect(screen.getByText(/9:00 AM - 6:00 PM/i)).toBeInTheDocument();
  });

  it('renders self-service help section', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByText(/Need Quick Help/i)).toBeInTheDocument();
    expect(screen.getByText(/Track Order/i)).toBeInTheDocument();
    expect(screen.getByText(/Size Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Returns Policy/i)).toBeInTheDocument();
    expect(screen.getByText(/Common FAQ/i)).toBeInTheDocument();
  });

  it('renders contact form', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByText(/Send us a Message/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Full Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Email Address/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Phone Number/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your Message/i)).toBeInTheDocument();
    expect(screen.getByText(/Send Message/i)).toBeInTheDocument();
  });
});
