import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('shows the mockup shell heading, section navigation, and submit preview route', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /kementerian contoh nasional/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /assessment sections/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /continue assessment/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /submit preview/i })).toBeInTheDocument();
  });
});
