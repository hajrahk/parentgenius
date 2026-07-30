import styles from './TabSwitcher.module.css';

function TabSwitcher({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'parent', label: 'Parent Training', icon: '👤' },
    { id: 'child', label: 'Child Training', icon: '🧒' },
    { id: 'tutorials', label: 'Tutorials Guidance', icon: '▶️' },
  ];

  return (
    <div className={styles.switcher}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={activeTab === tab.id ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className={styles.icon}>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default TabSwitcher;