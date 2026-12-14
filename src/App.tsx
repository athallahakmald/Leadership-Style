import {useState} from 'react';
import {CaseStudiesView} from './components/CaseStudiesView';
import {ComparisonView} from './components/ComparisonView';
import {Footer} from './components/Footer';
import {HomeDashboard} from './components/HomeDashboard';
import {Navbar} from './components/Navbar';
import {ReferencesView} from './components/ReferencesView';
import {ReflectionGuideView} from './components/ReflectionGuideView';
import {StyleModuleView} from './components/StyleModuleView';
import {AppSection, LeadershipStyleId} from './types/leadership';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [activeStyleId, setActiveStyleId] =
    useState<LeadershipStyleId>('coercive');

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectStyle = (styleId: LeadershipStyleId) => {
    setActiveStyleId(styleId);
    setActiveSection('articles');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeDashboard
            onSelectStyle={handleSelectStyle}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'articles' && (
          <StyleModuleView
            activeStyleId={activeStyleId}
            onSelectStyle={handleSelectStyle}
            onGoToComparison={() => handleNavigate('comparison')}
          />
        )}

        {activeSection === 'comparison' && (
          <ComparisonView onSelectStyle={handleSelectStyle} />
        )}

        {activeSection === 'cases' && (
          <CaseStudiesView onSelectStyle={handleSelectStyle} />
        )}

        {activeSection === 'reflection-guide' && (
          <ReflectionGuideView onNavigate={handleNavigate} />
        )}

        {activeSection === 'references' && <ReferencesView />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
