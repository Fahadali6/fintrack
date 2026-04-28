import { ACCOUNTS, CATEGORIES } from '@/lib/constants';

export default function TransactionModal({ modal, form, formError, onFormChange, onSave, onClose, saving = false }) {
  const isEdit = modal?.mode === 'edit';
  const update = (field) => (e) => onFormChange((prev) => ({ ...prev, [field]: e.target.value }));
  const setType = (type) => onFormChange((prev) => ({ ...prev, type }));

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card pop-in" style={{ width: '100%', maxWidth: 480, padding: 28 }}>
        {/* Title */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>
              {isEdit ? 'Edit Transaction' : 'New Transaction'}
            </div>
            {isEdit && (
              <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>
                Update the details below
              </div>
            )}
          </div>
          <button
            className="btn"
            onClick={onClose}
            style={{ background: '#F5F6FA', color: '#9CA3AF', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, border: '1px solid #E8EAF0' }}
          >
            ×
          </button>
        </div>

        {/* Income / Expense Toggle */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
          {['income', 'expense'].map((tp) => {
            const active = form.type === tp;
            const isIncome = tp === 'income';
            return (
              <button
                key={tp}
                className="btn"
                onClick={() => setType(tp)}
                style={{
                  padding: '11px',
                  fontSize: 13,
                  background: active ? (isIncome ? '#ECFDF5' : '#FFF5F5') : '#F8F9FC',
                  color: active ? (isIncome ? '#059669' : '#DC2626') : '#9CA3AF',
                  border: `1.5px solid ${active ? (isIncome ? '#A7F3D0' : '#FCA5A5') : '#E8EAF0'}`,
                  fontWeight: 700,
                }}
              >
                {isIncome ? '↑ Income' : '↓ Expense'}
              </button>
            );
          })}
        </div>

        {/* Form Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          {/* Account + Category */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <FieldGroup label="Account">
              <select value={form.account} onChange={update('account')}>
                {Object.values(ACCOUNTS).map((a) => (
                  <option key={a.id} value={a.id}>{a.icon} {a.label}</option>
                ))}
              </select>
            </FieldGroup>
            <FieldGroup label="Category">
              <select value={form.category} onChange={update('category')}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FieldGroup>
          </div>

          <FieldGroup label="Amount (PKR)">
            <input
              type="number"
              placeholder="e.g. 5000"
              value={form.amount}
              onChange={update('amount')}
            />
          </FieldGroup>

          <FieldGroup label="Description">
            <input
              type="text"
              placeholder="What was this for?"
              value={form.desc}
              onChange={update('desc')}
            />
          </FieldGroup>

          <FieldGroup label="Date">
            <input type="date" value={form.date} onChange={update('date')} />
          </FieldGroup>

          {/* Error */}
          {formError && (
            <div style={{ color: '#DC2626', fontSize: 13, padding: '9px 13px', background: '#FFF5F5', borderRadius: 8, border: '1px solid #FCA5A5', fontWeight: 500 }}>
              {formError}
            </div>
          )}

          {/* Save Button */}
          <button
            className="btn"
            onClick={onSave}
            disabled={saving}
            style={{
              background: isEdit
                ? 'linear-gradient(135deg,#0891B2,#06B6D4)'
                : 'linear-gradient(135deg,#4F46E5,#818CF8)',
              color: '#fff',
              padding: '13px',
              fontSize: 14,
              marginTop: 4,
              opacity: saving ? 0.7 : 1,
              cursor: saving ? 'not-allowed' : 'pointer',
              boxShadow: isEdit
                ? '0 2px 12px rgba(8,145,178,.22)'
                : '0 2px 12px rgba(79,70,229,.22)',
            }}
          >
            {saving ? '⏳ Saving…' : isEdit ? '✓ Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldGroup({ label, children }) {
  return (
    <div>
      <label
        style={{
          fontSize: 11,
          color: '#6B7280',
          display: 'block',
          marginBottom: 5,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}
