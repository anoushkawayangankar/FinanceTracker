import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import CategoryPieChart from '../components/Charts/CategoryPieChart'
import MonthlyTrendChart from '../components/Charts/MonthlyTrendChart'
import IncomeExpenseBarChart from '../components/Charts/IncomeExpenseBarChart'
import useCurrency from '../hooks/useCurrency'
import { formatINR } from '../utils/currencyFormatter'

const DISPLAY_CURRENCIES = ['USD', 'EUR', 'GBP', 'AED', 'SGD', 'JPY']

export default function Analytics() {
  const { transactions } = useFinance()
  const { rates, loading, error } = useCurrency()

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
    const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    return { income, expense, net: income - expense }
  }, [transactions])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      <div className="page-header analytics-header">
        <span className="hero-eyebrow">Behavior analytics</span>
        <h1>Turn raw transactions into spending patterns and budget signals.</h1>
        <p>Use category mix, monthly trend lines, and income-versus-expense comparisons to understand your financial behavior over time.</p>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 'var(--section-gap)' }}>
        <div className="kpi-card kpi-income">
          <div className="kpi-label">Total Income</div>
          <div className="kpi-value income">{formatINR(totals.income)}</div>
        </div>
        <div className="kpi-card kpi-expense">
          <div className="kpi-label">Total Expenses</div>
          <div className="kpi-value expense">{formatINR(totals.expense)}</div>
        </div>
        <div className="kpi-card kpi-balance">
          <div className="kpi-label">Net Balance</div>
          <div className={`kpi-value ${totals.net >= 0 ? 'income' : 'expense'}`}>{formatINR(totals.net)}</div>
        </div>
      </div>

      <div className="analytics-charts">
        <div className="analytics-charts-row">
          <div className="chart-card detailed">
            <h3>Monthly Trend</h3>
            <MonthlyTrendChart transactions={transactions} mode="detailed" />
          </div>
          <div className="chart-card detailed">
            <h3>Spending by Category</h3>
            <CategoryPieChart transactions={transactions} mode="detailed" />
          </div>
        </div>

        <div className="chart-card detailed chart-card-full">
          <h3>Income vs Expenses — Monthly</h3>
          <IncomeExpenseBarChart transactions={transactions} mode="detailed" />
        </div>
      </div>

      <div className="currency-widget-section">
        <h3>Currency Exchange Rates</h3>
        <p>1 INR = (live rates from exchangerate-api.com)</p>
        {loading && <p>Loading rates…</p>}
        {error && <p style={{ color: 'var(--red)' }}>Could not load rates: {error}</p>}
        {rates && (
          <div className="currency-rates">
            {DISPLAY_CURRENCIES.map((cur) => (
              <div key={cur} className="rate-chip">
                <span className="rate-chip-currency">{cur}</span>
                <span className="rate-chip-value">{rates[cur] ? rates[cur].toFixed(4) : 'N/A'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
