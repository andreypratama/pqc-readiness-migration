import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('shows the role landing and light-first zone labels', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /choose a demo role/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /entity area/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /restricted internal area/i })).toBeInTheDocument();
  });
});
