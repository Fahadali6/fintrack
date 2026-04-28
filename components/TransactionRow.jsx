import { ACCOUNTS } from '@/lib/constants';
import { formatPKR, formatDate } from '@/lib/utils';

export default function TransactionRow({ t, onEdit, onDelete, showDate = false }) {
  const acct = ACCOUNTS[t.account];
  const isIncome = t.type === 'income';

  return (
    <div className="tx-row">
      {/* Type Icon */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: isIncome ? '#ECFDF5' : '#FFF5F5',
          border: `1px solid ${isIncome ? '#D1FAE5' : '#FEE2E2'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 17,
          fontWeight: 700,
          color: isIncome ? '#059669' : '#DC2626',
          flexShrink: 0,
        }}
      >
        {isIncome ? '↑' : '↓'}
      </div>

      {/* Description + Meta */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontWeight: 600,
            fontSize: 14,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {t.description}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
          <span className="pill" style={{ background: acct.light, color: acct.accent, fontSize: 10 }}>
            {acct.icon} {acct.label}
          </span>
          <span className="pill" style={{ background: '#F5F6FA', color: '#6B7280', fontSize: 10, border: '1px solid #E8EAF0' }}>
            {t.category}
          </span>
          <span style={{ fontSize: 11, color: '#9CA3AF' }}>
            {formatDate(t.date, showDate)}
          </span>
        </div>
      </div>

      {/* Amount + Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontWeight: 700,
            fontSize: 14,
            color: isIncome ? '#059669' : '#DC2626',
            textAlign: 'right',
          }}
        >
          {isIncome ? '+' : '−'}{formatPKR(t.amount)}
        </div>

        {/* Edit / Delete — appear on row hover via CSS */}
        <div className="row-actions">
          <ActionBtn
            label="✎ Edit"
            color="#4F46E5"
            hoverBg="#EEF2FF"
            hoverBorder="#C7D2FE"
            onClick={() => onEdit(t)}
          />
          <ActionBtn
            label="✕"
            color="#DC2626"
            hoverBg="#FFF5F5"
            hoverBorder="#FCA5A5"
            onClick={() => onDelete(t.id)}
          />
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ label, color, hoverBg, hoverBorder, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: 'pointer',
        border: '1.5px solid #E8EAF0',
        borderRadius: 8,
        background: '#F8F9FC',
        color,
        fontSize: 12,
        fontWeight: 700,
        padding: '5px 10px',
        fontFamily: 'inherit',
        transition: 'all .15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = hoverBg;
        e.currentTarget.style.borderColor = hoverBorder;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#F8F9FC';
        e.currentTarget.style.borderColor = '#E8EAF0';
      }}
    >
      {label}
    </button>
  );
}
