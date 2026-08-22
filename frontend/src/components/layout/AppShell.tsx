import type { ReactNode } from 'react';

import type { RoleKey } from '../../data/mockRoles';
import { InsightRail } from './InsightRail';
import { ProgressNav } from './ProgressNav';
import { TopBar } from './TopBar';

type AppShellProps = {
  children: ReactNode;
  roleKey?: RoleKey;
  showNavigation?: boolean;
  showInsights?: boolean;
};

export function AppShell({
  children,
  roleKey,
  showNavigation = true,
  showInsights = true,
}: AppShellProps) {
  const contentOnly = !showNavigation && !showInsights;

  return (
    <div className="app-shell">
      <TopBar roleKey={roleKey} />
      <div className={`shell-body${contentOnly ? ' shell-body--content-only' : ''}`}>
        {showNavigation ? <ProgressNav roleKey={roleKey} /> : null}
        <main className={`content-panel${contentOnly ? ' content-panel--bare' : ''}`}>
          {children}
        </main>
        {showInsights ? <InsightRail roleKey={roleKey} /> : null}
      </div>
    </div>
  );
}
