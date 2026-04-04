import { render, screen } from '@testing-library/react';
import Footer from '../Components/Footer';
import React from 'react';

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
  },
}));

jest.mock(
  "react-router-dom",
  () => ({
    Link: ({ to, children }: any) => <a href={to}>{children}</a>,
    useLocation: () => ({ pathname: "/" }),
  }),
  { virtual: true }
);

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

describe('Footer Component', () => {
  test('renders IVL brand heading', () => {
    render(<Footer />);
    const brandHeading = screen.getByRole('heading', { level: 1, name: 'IVL' });
    expect(brandHeading).toBeInTheDocument();
  });

  test('renders About Us section', () => {
    render(<Footer />);
    const aboutHeading = screen.getByText('About Us');
    expect(aboutHeading).toBeInTheDocument();
  });

  test('renders About Us description text', () => {
    render(<Footer />);
    const description = screen.getByText(/Essence is where passion meets performance/i);
    expect(description).toBeInTheDocument();
  });

  test('renders Learn more link in About section', () => {
    render(<Footer />);
    const learnMoreLink = screen.getByText('Learn more');
    expect(learnMoreLink).toBeInTheDocument();
    expect(learnMoreLink).toHaveAttribute('href', '/about');
  });

  test('renders Main Menu section', () => {
    render(<Footer />);
    const mainMenuHeading = screen.getByText('Main Menu');
    expect(mainMenuHeading).toBeInTheDocument();
  });

  test('renders all Main Menu links', () => {
    render(<Footer />);
    const homeLink = screen.getByText('Home');
    const shopLink = screen.getByText('Shop');
    const aboutLink = screen.getByText('About');
    const checkoutLink = screen.getByText('Checkout');
    const contactLink = screen.getByText('Contact');

    expect(homeLink).toHaveAttribute('href', '/');
    expect(shopLink).toHaveAttribute('href', '/shop');
    expect(aboutLink).toHaveAttribute('href', '/about');
    expect(checkoutLink).toHaveAttribute('href', '/checkout');
    expect(contactLink).toHaveAttribute('href', '/contact');
  });

  test('renders Collections section', () => {
    render(<Footer />);
    const collectionsHeading = screen.getByText('Collections');
    expect(collectionsHeading).toBeInTheDocument();
  });

  test('renders all Collections links', () => {
    render(<Footer />);
    const topsLink = screen.getByText('Tops');
    const leggingsLink = screen.getByText('Leggings');
    const kitsLink = screen.getByText('Kits');
    const shoesLink = screen.getByText('Shoes');

    expect(topsLink).toHaveAttribute('href', '/shop');
    expect(leggingsLink).toHaveAttribute('href', '/shop');
    expect(kitsLink).toHaveAttribute('href', '/shop');
    expect(shoesLink).toHaveAttribute('href', '/shop');
  });

  test('displays correct copyright year', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear().toString();
    const copyrightText = screen.getByText(new RegExp(`© ${currentYear}`));
    expect(copyrightText).toBeInTheDocument();
  });

  test('renders IVL in copyright notice', () => {
    render(<Footer />);
    const copyright = screen.getByText(/all rights reserved/i);
    expect(copyright).toBeInTheDocument();
  });

  test('renders Privacy Policy link', () => {
    render(<Footer />);
    const privacyPolicyLinks = screen.getAllByText('Privacy Policy');
    expect(privacyPolicyLinks[0]).toBeInTheDocument();
  });

  test('renders Terms of Service link', () => {
    render(<Footer />);
    const termsLinks = screen.getAllByText('Terms of Service');
    expect(termsLinks[0]).toBeInTheDocument();
  });

  test('renders Cookie Policy link', () => {
    render(<Footer />);
    const cookieLinks = screen.getAllByText('Cookie Policy');
    expect(cookieLinks[0]).toBeInTheDocument();
  });

  test('renders footer element', () => {
    const { container } = render(<Footer />);
    const footerElement = container.querySelector('footer');
    expect(footerElement).toBeInTheDocument();
  });

  test('footer has correct background styling class', () => {
    const { container } = render(<Footer />);
    const footerElement = container.querySelector('footer');
    expect(footerElement).toHaveClass('bg-gradient-to-br');
    expect(footerElement).toHaveClass('from-neutral-900');
  });

  test('renders social media icons section', () => {
    const { container } = render(<Footer />);
    const socialLinks = container.querySelectorAll('a[title]');
    expect(socialLinks.length).toBeGreaterThan(0);
  });
});
