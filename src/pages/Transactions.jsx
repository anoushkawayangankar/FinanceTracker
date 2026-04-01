import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MdArrowOutward, MdTune } from 'react-icons/md'
import TransactionCard from '../components/TransactionCard'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import useTransactions from '../hooks/useTransactions'
import useDebounce from '../hooks/useDebounce'

const EMPTY_FILTERS = { category: '', type: '', dateFrom: '', dateTo: '' }

export default function Transactions() {
  const [searchRaw, setSearch] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [sortBy, setSortBy] = useState('date')
  const [sortDir, setSortDir] = useState('desc')

  const search = useDebounce(searchRaw, 300)
  const transactions = useTransactions({ search, ...filters, sortBy, sortDir })
  const hasActiveFilters = searchRaw || Object.values(filters).some(Boolean)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
      <div className="page-header-row page-header-panel">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <span className="hero-eyebrow">Transaction explorer</span>
          <h1>Search, filter, and review every money movement.</h1>
          <p>
            {transactions.length} result{transactions.length !== 1 ? 's' : ''} visible
            {hasActiveFilters ? ' with active search or filters.' : ' across your full ledger.'}
          </p>
        </div>
        <div className="page-header-actions">
          <div className="header-stat-chip">
            <MdTune />
            <span>{hasActiveFilters ? 'Filters on' : 'All entries'}</span>
          </div>
          <Link to="/transactions/new" className="btn btn-primary">
            Add Transaction <MdArrowOutward />
          </Link>
        </div>
      </div>

      <div className="toolbar">
        <div className="toolbar-row">
          <SearchBar value={searchRaw} onChange={setSearch} />
          <Filters filters={filters} onChange={setFilters} />
          {hasActiveFilters && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setFilters(EMPTY_FILTERS) }}>
              Clear
            </button>
          )}
        </div>
        <div className="toolbar-divider" />
        <div className="toolbar-row">
          <div className="sort-controls">
            <label>Sort</label>
            <select className="form-control" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
            </select>
            <select className="form-control" value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>No transactions match your filters.</p>
        </div>
      ) : (
        <div className="transaction-list">
          <AnimatePresence>
            {transactions.map((t) => <TransactionCard key={t.id} transaction={t} />)}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
