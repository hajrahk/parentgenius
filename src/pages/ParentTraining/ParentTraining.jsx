import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import DashboardHero from '../../components/DashboardHero/DashboardHero';
import TabSwitcher from '../../components/TabSwitcher/TabSwitcher';
import ParentTrainingContent from '../../components/ParentTrainingContent/ParentTrainingContent';
import ChildTrainingGrid from '../../components/ChildTrainingGrid/ChildTrainingGrid';
import TutorialsGuidance from '../../components/TutorialsGuidance/TutorialsGuidance';
import Footer from '../../components/Footer/Footer';

function ParentTraining() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'parent';
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <div>
      <Navbar />
      <DashboardHero />
      <TabSwitcher activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === 'parent' && <ParentTrainingContent />}
      {activeTab === 'child' && <ChildTrainingGrid />}
      {activeTab === 'tutorials' && <TutorialsGuidance />}

      <Footer />
    </div>
  );
}

export default ParentTraining;