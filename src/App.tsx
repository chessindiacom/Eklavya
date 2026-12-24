import { useEffect, useState } from 'react';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MissionSection } from './components/MissionSection';
import { OverviewSection } from './components/OverviewSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesSection } from './components/ServicesSection';
import { type ProjectItem, type TabId } from './data/siteData';

const VALID_TABS: TabId[] = ['overview', 'projects', 'services', 'connect', 'mission'];

function readTabFromHash(): TabId {
  try {
    const hash = window.location.hash.replace('#', '').toLowerCase() as TabId;
    return VALID_TABS.includes(hash) ? hash : 'overview';
  } catch {
    return 'overview';
  }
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
    try {
      if (window.location.hash !== `#${tab}`) {
        window.history.replaceState(null, '', `#${tab}`);
      }
    } catch {
      // Safe fallback in sandboxed iframes that block history mutations
    }
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#111315]">
      <ScrollProgressBar />
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewSection
            key="overview"
            onSelectTab={handleSelectTab}
            onOpenProject={setSelectedProject}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsSection
            key="projects"
            onOpenProject={setSelectedProject}
            onGoToServices={() => handleSelectTab('services')}
          />
        )}
        {activeTab === 'services' && <ServicesSection key="services" />}
        {activeTab === 'connect' && <ConnectSection key="connect" />}
        {activeTab === 'mission' && <MissionSection key="mission" />}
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
