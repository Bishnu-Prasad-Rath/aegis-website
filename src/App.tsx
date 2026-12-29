import { AppRoutes, type AppRoutesProps } from '@/app/AppRoutes';
import { AppShell } from '@/app/AppShell';
import './design-system/globals.css';

function App(props: AppRoutesProps) {
  return (
    <AppShell>
      <AppRoutes {...props} />
    </AppShell>
  );
}

export default App;
