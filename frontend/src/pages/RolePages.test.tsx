import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { ContributorDashboardPage } from './ContributorDashboardPage';
import { FinalApproverDecisionPage } from './FinalApproverDecisionPage';

describe('ContributorDashboardPage', () => {
  it('shows assigned contribution work instead of submission ownership', () => {
    render(
      <MemoryRouter>
        <ContributorDashboardPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /assigned contribution tasks/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/evidence requests/i)).toBeInTheDocument();
  });
});

describe('FinalApproverDecisionPage', () => {
  it('shows only approve and return for revision actions', () => {
    render(
      <MemoryRouter>
        <FinalApproverDecisionPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: /approve/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /return for revision/i })).toBeInTheDocument();
    expect(screen.queryByText(/edit score/i)).not.toBeInTheDocument();
  });
});
