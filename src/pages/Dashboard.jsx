import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MdArrowOutward, MdTrendingUp, MdWallet, MdRepeat } from 'react-icons/md'
import { useFinance } from '../context/FinanceContext'
import { formatINR, CATEGORY_ICONS } from '../utils/currencyFormatter'
import BudgetCard from '../components/BudgetCard'
import CategoryPieChart from '../components/Charts/CategoryPieChart'
import IncomeExpenseBarChart from '../components/Charts/IncomeExpenseBarChart'
import useBudget from '../hooks/useBudget'
import { format } from 'date-fns'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } }

export default function Dashboard() {
  const { transactions } = useFinance()
  const budget = useBudget()

  const stats = useMemo(() => {
    const now = format(new Date(), 'yyyy-MM')
    const monthly = transactions.filter((t) => t.date.startsWith(now))
    const totalIncome  = monthly.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
    const totalExpense = monthly.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    const catMap = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + Number(t.amount); return acc }, {})
    const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0]
    return { totalIncome, totalExpense, net: totalIncome - totalExpense, topCat }
  }, [transactions])

  const recent = transactions.slice(0, 5)
  const recurringCount = transactions.filter((t) => t.recurring).length

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item} className="hero-panel hero-panel-dashboard">
        <div className="hero-panel-copy">
          <span className="hero-eyebrow">Monthly command center</span>
          <h1>See where your money is moving before the month gets away from you.</h1>
          <p>
            Track income, spot spending spikes, and stay ahead of recurring bills across
            cards, subscriptions, UPI, and cash.
          </p>
          <div className="hero-actions">
            <Link to="/transactions/new" className="btn btn-primary">
              Add Transaction
            </Link>
            <Link to="/analytics" className="btn btn-ghost">
              Open Analytics <MdArrowOutward />
            </Link>
          </div>
        </div>
        <div className="hero-panel-aside">
          <div className="hero-aside-card">
            <span>Current Month</span>
            <strong>{format(new Date(), 'MMMM yyyy')}</strong>
          </div>
          <div className="hero-aside-grid">
            <div>
              <MdWallet />
              <span>{formatINR(stats.net)}</span>
              <small>net balance</small>
            </div>
            <div>
              <MdTrendingUp />
              <span>{stats.topCat ? stats.topCat[0] : 'No leader'}</span>
              <small>top spend category</small>
            </div>
            <div>
              <MdRepeat />
              <span>{recurringCount}</span>
              <small>recurring entries</small>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <div className="kpi-grid">
          {[
            { label: 'Monthly Income',   value: stats.totalIncome,  cls: 'income',  variant: 'kpi-income'  },
            { label: 'Monthly Expenses', value: stats.totalExpense, cls: 'expense', variant: 'kpi-expense' },
            { label: 'Net Balance',      value: stats.net,          cls: stats.net >= 0 ? 'income' : 'expense', variant: 'kpi-balance' },
            { label: 'Top Category',     value: null,               cls: 'top',     variant: 'kpi-top'     },
          ].map(({ label, value, cls, variant }) => (
            <div key={label} className={`kpi-card ${variant}`}>
              <div className="kpi-label">{label}</div>
              {value !== null
                ? <div className={`kpi-value ${cls}`}>{formatINR(value)}</div>
                : <div className="kpi-value top" style={{ fontSize: '1.3rem', letterSpacing: '-0.01em' }}>
                    {stats.topCat ? `${CATEGORY_ICONS[stats.topCat[0]]} ${stats.topCat[0]}` : '—'}
                  </div>
              }
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="dashboard-section">
        <BudgetCard {...budget} />
      </motion.div>

      <motion.div variants={item} className="dashboard-section">
        <div className="recent-header">
          <h2>Recent Transactions</h2>
          <Link to="/transactions">View all →</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state" style={{ padding: '32px 20px' }}>
            <div className="empty-state-icon">💸</div>
            <p>No transactions yet.<br />Add your first one to get started.</p>
            <Link to="/transactions/new" className="empty-state-cta">+ Add Transaction</Link>
          </div>
        ) : (
          <div className="transaction-list">
            {recent.map((t) => (
              <div key={t.id} className={`transaction-card${t.recurring ? ' recurring' : ''}`}>
                <div className={`tc-icon ${t.type}`}>{CATEGORY_ICONS[t.category] || '💰'}</div>
                <div className="tc-info">
                  <div className="tc-title">{t.title}</div>
                  <div className="tc-meta">
                    <span className="tc-badge">{t.category}</span>
                    {t.recurring && <span className="tc-badge recurring">Recurring</span>}
                    <span>{format(new Date(t.date + 'T00:00:00'), 'dd MMM')}</span>
                  </div>
                </div>
                <div className={`tc-amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '−'}{formatINR(t.amount)}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div variants={item} className="dashboard-section">
        <div className="recent-header" style={{ marginBottom: 14 }}>
          <h2>Spending Overview</h2>
        </div>
        <div className="charts-grid">
          <div className="chart-card">
            <h3>By Category</h3>
            <CategoryPieChart transactions={transactions} mode="supporting" />
          </div>
          <div className="chart-card">
            <h3>Income vs Expenses</h3>
            <IncomeExpenseBarChart transactions={transactions} mode="supporting" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
