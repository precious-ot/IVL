import { render, screen } from '@testing-library/react';
import About from '../About';
import React from 'react';

describe('About Component', () => {
  it('renders About Us heading', () => {
    render(<About />);
    const heading = screen.getByText('About Us');
    expect(heading).toBeInTheDocument();
  });

  it('renders About component', async () => {
    render(<About />);
    const aboutImg = screen.getByAltText('about-us2');
    expect(aboutImg).toBeInTheDocument();
  });
});
