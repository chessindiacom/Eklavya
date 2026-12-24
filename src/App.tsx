import { useEffect, useState } from 'react';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MissionSection } from './components/MissionSection';
import { OverviewSection } from './components/OverviewSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { type ProjectItem, type TabId } from './data/siteData';

const VALID_TABS: TabId[] = ['overview', 'projects', 'services', 'connect', 'mission'];

function readTabFromHash(): TabId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as TabId;
  return VALID_TABS.includes(hash) ? hash : 'overview';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    typeof window !== 'undefined' ? readTabFromHash() : 'overview'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(readTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#111315]">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewSection
            onSelectTab={handleSelectTab}
            onOpenProject={setSelectedProject}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsSection
            onOpenProject={setSelectedProject}
            onGoToServices={() => handleSelectTab('services')}
          />
        )}
        {activeTab === 'services' && <ServicesSection />}
        {activeTab === 'connect' && <ConnectSection />}
        {activeTab === 'mission' && <MissionSection />}
      </main>

      <Footer onSelectTab={handleSelectTab} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onGoToServices={() => handleSelectTab('services')}
      />
    </div>
  );
}
