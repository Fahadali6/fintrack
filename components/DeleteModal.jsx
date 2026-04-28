export default function DeleteModal({ onConfirm, onCancel }) {
  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="card pop-in" style={{ width: '100%', maxWidth: 360, padding: 28, textAlign: 'center' }}>
        {/* Icon */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: '#FFF5F5',
            border: '1px solid #FEE2E2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            margin: '0 auto 14px',
          }}
        >
          🗑
        </div>

        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>
          Delete Transaction?
        </div>
        <div style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 22 }}>
          This action cannot be undone.
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn"
            onClick={onCancel}
            style={{ flex: 1, background: '#F5F6FA', color: '#6B7280', padding: '11px', border: '1px solid #E8EAF0' }}
          >
            Cancel
          </button>
          <button
            className="btn"
            onClick={onConfirm}
            style={{ flex: 1, background: '#EF4444', color: '#fff', padding: '11px' }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
