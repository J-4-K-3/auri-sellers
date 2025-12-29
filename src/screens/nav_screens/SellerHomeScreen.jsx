import React, { useState } from 'react'
import { useAppTheme } from '../../theme/ThemeProvider'
import './SellerHomeScreen.css'

// Mock data - will be replaced with real data later
const mockData = {
  todayOrders: 5,
  pendingActions: 3,
  availableBalance: 1250.00,
  pendingPayout: 320.00,
  hasProducts: true,
  hasOrders: false
}

function SellerHomeScreen() {
  const [sellerData] = useState(mockData)
  const theme = useAppTheme()

  const renderTodaySection = () => (
    <div className="card section-card">
      <div className="section-title">Today</div>
      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-number">{sellerData.todayOrders}</div>
          <div className="stat-label">New Orders</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{sellerData.pendingActions}</div>
          <div className="stat-label">Pending Actions</div>
        </div>
      </div>
    </div>
  )

  const renderMoneySection = () => (
    <div className="card section-card">
      <div className="section-title">Money</div>
      <div className="money-row">
        <div className="money-item">
          <div className="money-amount">${sellerData.availableBalance.toFixed(2)}</div>
          <div className="money-label">Available Balance</div>
        </div>
        <div className="money-item">
          <div className="money-amount">${sellerData.pendingPayout.toFixed(2)}</div>
          <div className="money-label">Pending Payout</div>
        </div>
      </div>
      <button 
        className="btn withdraw-button"
        onClick={() => {}}
      >
        Withdraw
      </button>
    </div>
  )

  const renderPrimaryAction = () => {
    if (sellerData.hasProducts && !sellerData.hasOrders) {
      return (
        <div className="card action-card">
          <div className="action-title">Ready to fulfill orders?</div>
          <div className="action-description">
            You have new orders waiting for your attention.
          </div>
          <button 
            className="btn action-button"
            onClick={() => {}}
          >
            View Orders
          </button>
        </div>
      )
    } else if (!sellerData.hasProducts) {
      return (
        <div className="card action-card">
          <div className="action-title">Start selling today</div>
          <div className="action-description">
            Add your first product to start receiving orders.
          </div>
          <button 
            className="btn action-button"
            onClick={() => {}}
          >
            Add Product
          </button>
        </div>
      )
    }
    return null
  }

  const renderEmptyState = () => {
    if (!sellerData.hasProducts && !sellerData.hasOrders) {
      return (
        <div className="card empty-state-card">
          <div className="empty-state-title">Welcome to Auri Shop!</div>
          <div className="empty-state-description">
            Get started by adding your first product or exploring our seller resources.
          </div>
          <div className="empty-state-actions">
            <button 
              className="btn action-button"
              onClick={() => {}}
            >
              Add Product
            </button>
            <button 
              className="btn btn-outline action-button"
              onClick={() => {}}
            >
              Learn More
            </button>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="seller-home-container">
      <div className="header">
        <div className="header-title">Seller Dashboard</div>
        <div className="header-subtitle">Manage your store and track performance</div>
      </div>

      {renderTodaySection()}
      {renderMoneySection()}
      {renderPrimaryAction()}
      {renderEmptyState()}
    </div>
  )
}

export default SellerHomeScreen
