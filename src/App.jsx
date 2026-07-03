import { useMemo, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
} from 'recharts';
import { initialSubscriptions, budget, monthlyHistory, presetServices, CATEGORY_COLORS } from './data';
import './index.css';

function initials(name) {
  return name.slice(0, 2).toUpperCase();
}

function daysUntil(date) {
  const now = new Date();
  const diff = Math.ceil((date - now) / (1000 * 60 * 60 * 24));
  return diff;
}

function formatMoney(n, currency) {
  return `${n.toLocaleString('ru-RU')} ${currency}`;
}

function Dashboard({ subscriptions }) {
  const monthTotal = subscriptions.reduce((sum, s) => sum + s.price, 0);
  const upcoming = [...subscriptions]
    .sort((a, b) => a.nextChargeDate - b.nextChargeDate)
    .slice(0, 3);

  const byCategory = useMemo(() => {
    const map = {};
    subscriptions.forEach((s) => {
      map[s.category] = (map[s.category] || 0) + s.price;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [subscriptions]);

  return (
    <div className="screen">
      <div className="header-title">Главная</div>

      <div className="card">
        <div className="muted">Траты в этом месяце</div>
        <div className="big-number">{formatMoney(monthTotal, '₸')}</div>
        <div className="muted">{subscriptions.length} активных сервисов</div>
      </div>

      <div className="card">
        <div className="section-title">Скоро списание</div>
        {upcoming.map((s) => {
          const days = daysUntil(s.nextChargeDate);
          const soon = days <= 3;
          return (
            <div className="subscription-row" key={s.id}>
              <div className="logo-badge" style={{ background: s.color }}>{initials(s.name)}</div>
              <div className="row-main">
                <div className="row-title">{s.name}</div>
                <div className={`row-sub ${soon ? 'urgent' : ''}`}>через {days} дн.</div>
              </div>
              <div className="row-price">{formatMoney(s.price, s.currency)}</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="section-title">Куда уходят деньги</div>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
              {byCategory.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#999'} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatMoney(v, '₸')} />
          </PieChart>
        </ResponsiveContainer>
        {byCategory.map((c) => (
          <div className="legend-item" key={c.name}>
            <span className="dot" style={{ background: CATEGORY_COLORS[c.name] || '#999' }} />
            <span>{c.name}</span>
            <span className="muted">— {formatMoney(c.value, '₸')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddSubscriptionSheet({ onClose, onAdd }) {
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="section-title">Добавить подписку</div>
        <div className="muted" style={{ marginBottom: 12 }}>Выберите сервис из списка</div>
        {presetServices.map((p) => (
          <button type="button" className="preset-item" key={p.name} onClick={() => onAdd(p)}>
            <div className="logo-badge" style={{ background: p.color }}>{initials(p.name)}</div>
            <div className="row-main">
              <div className="row-title">{p.name}</div>
              <div className="row-sub">{p.category}</div>
            </div>
            <div className="row-price">{formatMoney(p.price, '₸')}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SubscriptionsScreen({ subscriptions, onAdd }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const total = subscriptions.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="screen">
      <div className="header-title">Мои подписки</div>

      <div className="card">
        <div className="summary-header">
          <div>
            <div className="muted">Всего подписок</div>
            <div className="big-number" style={{ fontSize: 28 }}>{subscriptions.length}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="muted">В месяц</div>
            <div className="big-number" style={{ fontSize: 28 }}>{formatMoney(total, '₸')}</div>
          </div>
        </div>
      </div>

      <div className="card">
        {subscriptions.length === 0 && (
          <div className="empty-state">Пока нет подписок. Добавьте первую!</div>
        )}
        {subscriptions.map((s) => (
          <div className="subscription-row" key={s.id}>
            <div className="logo-badge" style={{ background: s.color }}>{initials(s.name)}</div>
            <div className="row-main">
              <div className="row-title">{s.name}</div>
              <div className="row-sub">{s.category} · {s.cycle}</div>
            </div>
            <div className="row-price">{formatMoney(s.price, s.currency)}</div>
          </div>
        ))}
      </div>

      <button type="button" className="btn-primary" onClick={() => setSheetOpen(true)}>
        + Добавить подписку
      </button>

      {sheetOpen && (
        <AddSubscriptionSheet
          onClose={() => setSheetOpen(false)}
          onAdd={(preset) => {
            onAdd(preset);
            setSheetOpen(false);
          }}
        />
      )}
    </div>
  );
}

function AnalyticsScreen({ subscriptions }) {
  const monthTotal = subscriptions.reduce((sum, s) => sum + s.price, 0);
  const percent = Math.min(100, Math.round((monthTotal / budget.monthlyLimit) * 100));
  const over = monthTotal > budget.monthlyLimit;
  const avg = Math.round(monthlyHistory.reduce((s, m) => s + m.total, 0) / monthlyHistory.length);

  return (
    <div className="screen">
      <div className="header-title">Аналитика</div>

      <div className="card">
        <div className="section-title">Бюджет месяца</div>
        <div className="summary-header">
          <div className={over ? 'big-number urgent' : 'big-number'} style={{ fontSize: 26 }}>
            {formatMoney(monthTotal, budget.currency)}
          </div>
          <div className="muted">из {formatMoney(budget.monthlyLimit, budget.currency)}</div>
        </div>
        <div className="progress-track">
          <div className={`progress-fill ${over ? 'over' : ''}`} style={{ width: `${percent}%` }} />
        </div>
        {over && <div className="urgent" style={{ marginTop: 8, fontSize: 14 }}>Бюджет превышен на {formatMoney(monthTotal - budget.monthlyLimit, budget.currency)}</div>}
      </div>

      <div className="card">
        <div className="section-title">Траты по месяцам</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyHistory}>
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis hide />
            <Tooltip formatter={(v) => formatMoney(v, '₸')} />
            <Bar dataKey="total" fill="#7C3AED" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div className="section-title">Сводка</div>
        <div className="muted">Средние траты за 6 месяцев</div>
        <div className="big-number" style={{ fontSize: 24 }}>{formatMoney(avg, '₸')}</div>
      </div>
    </div>
  );
}

function RemindersScreen({ subscriptions, onToggle }) {
  const sorted = [...subscriptions].sort((a, b) => a.nextChargeDate - b.nextChargeDate);

  return (
    <div className="screen">
      <div className="header-title">Напоминания</div>
      <div className="card">
        {sorted.map((s) => {
          const days = daysUntil(s.nextChargeDate);
          return (
            <div className="subscription-row" key={s.id}>
              <div className="logo-badge" style={{ background: s.color }}>{initials(s.name)}</div>
              <div className="row-main">
                <div className="row-title">{s.name}</div>
                <div className="row-sub">Списание через {days} дн.</div>
              </div>
              <button
                type="button"
                className={`switch ${s.reminderEnabled ? 'on' : ''}`}
                onClick={() => onToggle(s.id)}
                aria-label={`Напоминание для ${s.name}`}
              >
                <span className="switch-knob" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TABS = [
  { key: 'home', label: 'Главная', icon: '🏠' },
  { key: 'subs', label: 'Подписки', icon: '📋' },
  { key: 'analytics', label: 'Аналитика', icon: '📊' },
  { key: 'reminders', label: 'Пуши', icon: '🔔' },
];

function App() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [tab, setTab] = useState('home');

  function addSubscription(preset) {
    const next = new Date();
    next.setDate(next.getDate() + 30);
    setSubscriptions((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: preset.name,
        color: preset.color,
        category: preset.category,
        price: preset.price,
        currency: '₸',
        cycle: 'месяц',
        nextChargeDate: next,
        reminderEnabled: true,
      },
    ]);
  }

  function toggleReminder(id) {
    setSubscriptions((prev) => prev.map((s) => (s.id === id ? { ...s, reminderEnabled: !s.reminderEnabled } : s)));
  }

  return (
    <div className="app">
      {tab === 'home' && <Dashboard subscriptions={subscriptions} />}
      {tab === 'subs' && <SubscriptionsScreen subscriptions={subscriptions} onAdd={addSubscription} />}
      {tab === 'analytics' && <AnalyticsScreen subscriptions={subscriptions} />}
      {tab === 'reminders' && <RemindersScreen subscriptions={subscriptions} onToggle={toggleReminder} />}

      <nav className="bottom-nav">
        {TABS.map((t) => (
          <button
            type="button"
            key={t.key}
            className={`nav-item ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            <span className="nav-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
