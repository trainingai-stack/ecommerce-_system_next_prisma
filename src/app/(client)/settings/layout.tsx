import SidebarCard from '@/components/SidebarCard';
import { MainContainer, TwoColsLayout } from '@/components/TwoColsLayout';

import Sidebar from './Sidebar';

type SettingsLayoutProps = {
  children: React.ReactNode;
};

const SettingsLayout: React.FC<SettingsLayoutProps> = ({ children }) => {
  return (
    <TwoColsLayout>
      <aside>
        <SidebarCard title="Settings">
          <Sidebar />
        </SidebarCard>
      </aside>
      <MainContainer>{children}</MainContainer>
    </TwoColsLayout>
  );
};

export default SettingsLayout;
