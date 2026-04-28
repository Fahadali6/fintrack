import { ACCOUNTS } from '@/lib/constants';
import TransactionRow from './TransactionRow';

export default function History({ visibleTxs, filterAccount, onFilterChange, onEdit, onDelete }) {
  return (
    <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header + Filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>Transaction History</div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['all', 'me', 'brother'].map((a) => (
            <FilterButton
              key={a}
              id={a}
              active={filterAccount === a}
              onClick={() => onFilterChange(a)}
            />
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="card" style={{ overflow: 'hidden' }}>
        {visibleTxs.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#9CA3AF' }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>📭</div>
            No transactions found.
          </div>
        ) : (
          visibleTxs.map((t) => (
            <TransactionRow key={t.id} t={t} onEdit={onEdit} onDelete={onDelete} showDate />
          ))
        )}
      </div>
    </div>
  );
}

function FilterButton({ id, active, onClick }) {
  const isAll = id === 'all';
  const acct = !isAll ? ACCOUNTS[id] : null;
  const activeColor = id === 'brother' ? '#0891B2' : '#4F46E5';

  return (
    <button
      className="btn"
      onClick={onClick}
      style={{
        fontSize: 12,
        padding: '6px 14px',
        background: active ? activeColor : '#fff',
        color: active ? '#fff' : '#6B7280',
        border: `1.5px solid ${active ? 'transparent' : '#E8EAF0'}`,
        boxShadow: active ? '0 2px 8px rgba(79,70,229,.18)' : 'none',
      }}
    >
      {isAll ? 'All' : `${acct.icon} ${id === 'me' ? 'Mine' : 'Brother'}`}
    </button>
  );
}
