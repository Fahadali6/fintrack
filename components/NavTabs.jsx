const TABS = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'history',   label: '🗂 History' },
];

export default function NavTabs({ activeTab, onTabChange }) {
  return (
    <nav
      style={{
        padding: '10px 24px',
        background: '#F5F6FA',
        borderBottom: '1px solid #E8EAF0',
        display: 'flex',
        gap: 4,
      }}
    >
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
