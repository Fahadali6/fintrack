'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import NavTabs from '@/components/NavTabs';
import Dashboard from '@/components/Dashboard';
import History from '@/components/History';
import TransactionModal from '@/components/TransactionModal';
import DeleteModal from '@/components/DeleteModal';

const emptyForm = () => ({
  account: 'me',
  type: 'expense',
  amount: '',
  category: 'Food',
  desc: '',
  date: new Date().toISOString().split('T')[0],
});

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [filterAccount, setFilterAccount] = useState('all');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [animKey, setAnimKey] = useState(0);

  // ── Fetch all transactions from Supabase ───────────────────────
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/transactions');
      if (!res.ok) throw new Error('Failed to load transactions.');
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // ── Modal helpers ──────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyForm());
    setFormError('');
    setModal({ mode: 'add' });
  };

  const openEdit = (t) => {
    setForm({
      account: t.account,
      type: t.type,
      amount: String(t.amount),
      category: t.category,
      desc: t.description,
      date: t.date,
    });
    setFormError('');
    setModal({ mode: 'edit', id: t.id });
  };

  const closeModal = () => setModal(null);

  // ── Stats ──────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const calc = (acct) => {
      const txs = transactions.filter((t) => t.account === acct);
      const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      return { income, expense, balance: income - expense };
    };
    const me = calc('me');
    const brother = calc('brother');
    return {
      me,
      brother,
      combined: {
        income: me.income + brother.income,
        expense: me.expense + brother.expense,
        balance: me.balance + brother.balance,
      },
    };
  }, [transactions]);

  // ── Visible transactions (history tab) ─────────────────────────
  const visibleTxs = useMemo(() => {
    const list =
      filterAccount === 'all'
        ? transactions
        : transactions.filter((t) => t.account === filterAccount);
    return [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, filterAccount]);

  // ── Validation ─────────────────────────────────────────────────
  const validateForm = () => {
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      setFormError('Please enter a valid amount.');
      return false;
    }
    if (!form.desc.trim()) {
      setFormError('Please add a description.');
      return false;
    }
    return true;
  };

  // ── Save (Add or Edit) ─────────────────────────────────────────
  const handleSave = async () => {
    if (!validateForm()) return;
    setSaving(true);
    try {
      if (modal.mode === 'add') {
        const res = await fetch('/api/transactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, amount: Number(form.amount), description: form.desc }),
        });
        if (!res.ok) {
          const err = await res.json();
          setFormError(err.error || 'Failed to save transaction.');
          return;
        }
        const newTx = await res.json();
        setTransactions((prev) => [newTx, ...prev]);
        setAnimKey((k) => k + 1);
      } else {
        const res = await fetch(`/api/transactions/${modal.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, amount: Number(form.amount), description: form.desc }),
        });
        if (!res.ok) {
          const err = await res.json();
          setFormError(err.error || 'Failed to update transaction.');
          return;
        }
        const updated = await res.json();
        setTransactions((prev) =>
          prev.map((t) => (t.id === modal.id ? updated : t))
        );
      }
      closeModal();
    } catch {
      setFormError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ─────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete.');
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert('Failed to delete transaction. Please try again.');
    } finally {
      setDeleteId(null);
    }
  };

  // ── Loading state ──────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#F5F6FA', display: 'flex', flexDirection: 'column' }}>
        <Header onAddClick={openAdd} />
        <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
          <div style={{ width: 40, height: 40, border: '3px solid #E8EAF0', borderTopColor: '#4F46E5', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
          <div style={{ color: '#9CA3AF', fontSize: 14 }}>Loading transactions…</div>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────────────
  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#F5F6FA', display: 'flex', flexDirection: 'column' }}>
        <Header onAddClick={openAdd} />
        <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 36 }}>⚠️</div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Could not connect to database</div>
          <div style={{ color: '#9CA3AF', fontSize: 13, maxWidth: 320, textAlign: 'center' }}>{error}</div>
          <button
            onClick={fetchTransactions}
            style={{ marginTop: 8, padding: '10px 24px', background: 'linear-gradient(135deg,#4F46E5,#818CF8)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 600, cursor: 'pointer', fontSize: 14 }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F6FA' }}>
      <Header onAddClick={openAdd} />
      <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <main style={{ padding: '24px', maxWidth: 920, margin: '0 auto' }}>
        {activeTab === 'dashboard' && (
          <Dashboard
            key={animKey}
            stats={stats}
            transactions={transactions}
            onEdit={openEdit}
            onDelete={setDeleteId}
            onViewAll={() => setActiveTab('history')}
          />
        )}
        {activeTab === 'history' && (
          <History
            visibleTxs={visibleTxs}
            filterAccount={filterAccount}
            onFilterChange={setFilterAccount}
            onEdit={openEdit}
            onDelete={setDeleteId}
          />
        )}
      </main>

      {modal && (
        <TransactionModal
          modal={modal}
          form={form}
          formError={formError}
          onFormChange={setForm}
          onSave={handleSave}
          onClose={closeModal}
          saving={saving}
        />
      )}

      {deleteId && (
        <DeleteModal
          onConfirm={() => handleDelete(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
