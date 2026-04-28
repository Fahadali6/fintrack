export default function Header({ onAddClick }) {
  return (
    <header
      style={{
        padding: '16px 24px',
        borderBottom: '1px solid #E8EAF0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        background: 'rgba(245,246,250,.95)',
        backdropFilter: 'blur(12px)',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 11,
            background: 'linear-gradient(135deg,#4F46E5,#818CF8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 17,
            boxShadow: '0 2px 8px rgba(79,70,229,.28)',
          }}
        >
          💰
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: '-.4px' }}>
            FinTrack
          </div>
          <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>
            Family Expense Manager
          </div>
        </div>
      </div>

      {/* Add Transaction Button */}
      <button
        className="btn"
        onClick={onAddClick}
        style={{
          background: 'linear-gradient(135deg,#4F46E5,#818CF8)',
          color: '#fff',
          padding: '9px 18px',
          fontSize: 13,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          boxShadow: '0 2px 10px rgba(79,70,229,.25)',
        }}
      >
        <span style={{ fontSize: 18, lineHeight: 1, fontWeight: 300 }}>+</span>
        Add Transaction
      </button>
    </header>
  );
}
