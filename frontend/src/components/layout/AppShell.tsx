import type { ReactNode } from 'react';

import { InsightRail } from './InsightRail';
import { ProgressNav } from './ProgressNav';
import { TopBar } from './TopBar';

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <TopBar />
      <div className="shell-body">
        <ProgressNav />
        <main className="content-panel">{children}</main>
        <InsightRail />
      </div>
    </div>
  );
}
