import { ACCOUNTS } from '@/lib/constants';
import { formatPKR } from '@/lib/utils';
import TransactionRow from './TransactionRow';

export default function Dashboard({ stats, transactions, onEdit, onDelete, onViewAll }) {
  const recentTxs = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* ── Combined Total Banner ── */}
      <CombinedBanner stats={stats} total={transactions.length} />

      {/* ── Individual Account Cards ── */}
      <div
        className="grid-2"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
      >
        {Object.values(ACCOUNTS).map((acct) => (
          <AccountCard
            key={acct.id}
            acct={acct}
            stats={stats[acct.id]}
            txCount={transactions.filter((t) => t.account === acct.id).length}
          />
        ))}
      </div>

      {/* ── Recent Transactions ── */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #F3F4F8',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 15 }}>Recent Transactions</div>
          <button
            className="btn"
            onClick={onViewAll}
            style={{
              background: '#F5F6FA',
              color: '#6B7280',
              fontSize: 12,
              padding: '5px 14px',
              border: '1px solid #E8EAF0',
            }}
          >
            View All →
          </button>
        </div>
        {recentTxs.map((t) => (
          <TransactionRow key={t.id} t={t} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function CombinedBanner({ stats, total }) {
  const { combined } = stats;
  return (
    <div
      style={{
        background: 'linear-gradient(135deg,#4F46E5 0%,#7C3AED 55%,#A855F7 100%)',
        borderRadius: 20,
        padding: '28px 32px',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(79,70,229,.22)',
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.06)' }} />
      <div style={{ position: 'absolute', bottom: -20, right: 90, width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,255,255,.04)' }} />

      <div style={{ fontSize: 11, color: 'rgba(255,255,255,.65)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
        Combined Total Balance
      </div>
      <div className="stat-num" style={{ fontSize: 'clamp(28px,6vw,44px)', color: '#fff', marginBottom: 18 }}>
        {combined.balance < 0 ? '−' : ''}{formatPKR(combined.balance)}
      </div>
      <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
        {[
          ['Total Income',   `+${formatPKR(combined.income)}`,   '#A7F3D0'],
          ['Total Expenses', `−${formatPKR(combined.expense)}`,  '#FCA5A5'],
          ['Transactions',   `${total} total`,                    '#fff'],
        ].map(([label, val, clr]) => (
          <div key={label}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.6)', marginBottom: 3 }}>{label}</div>
            <div style={{ color: clr, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}>{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountCard({ acct, stats, txCount }) {
  return (
    <div className="card acct-card" style={{ padding: '22px 24px', borderTop: `3px solid ${acct.accent}` }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: acct.light, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {acct.icon}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{acct.label}</div>
          <div style={{ fontSize: 11, color: '#9CA3AF' }}>{txCount} transactions</div>
        </div>
      </div>

      {/* Balance */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .8 }}>Balance</div>
        <div className="stat-num" style={{ color: stats.balance >= 0 ? acct.accent : '#EF4444' }}>
          {stats.balance < 0 ? '−' : ''}{formatPKR(stats.balance)}
        </div>
      </div>

      {/* Income / Expense mini cards */}
      <div style={{ display: 'flex', gap: 10 }}>
        <MiniStat label="Income" value={`+${formatPKR(stats.income)}`} color="#059669" bg="#F0FDF4" border="#D1FAE5" />
        <MiniStat label="Expenses" value={`−${formatPKR(stats.expense)}`} color="#DC2626" bg="#FFF5F5" border="#FEE2E2" />
      </div>
    </div>
  );
}

function MiniStat({ label, value, color, bg, border }) {
  return (
    <div style={{ flex: 1, background: bg, borderRadius: 10, padding: '10px 12px', border: `1px solid ${border}` }}>
      <div style={{ fontSize: 10, color: '#6B7280', marginBottom: 3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .8 }}>{label}</div>
      <div style={{ color, fontWeight: 700, fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}>{value}</div>
    </div>
  );
}
