import { formatINR } from '../utils/currencyFormatter'

export default function BudgetCard({ spent, remaining, pct, monthly }) {
  const color = pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--yellow)' : 'var(--accent)'
  const safeRemaining = Math.max(0, remaining)
  const statusCls = pct >= 90 ? 'danger' : pct >= 70 ? 'warn' : 'safe'
  const statusCopy = pct >= 90 ? 'Budget almost exhausted' : pct >= 70 ? 'Approaching your limit' : 'Spending is under control'

  return (
    <div className="budget-hero">
      <div className="budget-hero-top">
        <div>
          <div className="budget-hero-label">Monthly Budget</div>
          <div className="budget-hero-subtitle">{statusCopy}</div>
        </div>
        <div className={`budget-status-pill ${statusCls}`}>{pct.toFixed(0)}% used</div>
      </div>

      <div className={`budget-hero-value ${statusCls}`}>
        {formatINR(safeRemaining)}
      </div>
      <div className="budget-hero-sub">remaining of {formatINR(monthly)}</div>

      <div className="budget-bar-wrap">
        <div className="budget-bar" style={{ width: `${pct}%`, background: color }} />
      </div>

      <div className="budget-stats">
        <span className="budget-stat-item">
          <strong>{formatINR(spent)}</strong>
          <small>spent so far</small>
        </span>
        <span className="budget-stat-item">
          <strong>{formatINR(monthly)}</strong>
          <small>monthly target</small>
        </span>
      </div>
    </div>
  )
}
