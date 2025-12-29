import React, { useState } from 'react'
import './SellerAccountScreen.css'

// Mock data - will be replaced with real data later
const mockData = {
  availableBalance: 1250.00,
  pendingAmounts: 320.00,
  storeInfo: {
    name: 'TechStore Pro',
    description: 'Your one-stop shop for the latest technology',
    sellerType: 'Nationwide',
    verificationStatus: 'Pending'
  },
  paymentHistory: [
    { id: 1, date: '2024-01-10', amount: 450.00, status: 'Completed' },
    { id: 2, date: '2024-01-03', amount: 380.00, status: 'Completed' },
    { id: 3, date: '2023-12-27', amount: 520.00, status: 'Completed' }
  ]
}

function SellerAccountScreen() {
  const [activeTab, setActiveTab] = useState('Earnings')

  const renderEarningsTab = () => (
    <div>
      <div className="card balance-card">
        <div className="section-title">Account Balance</div>
        <div className="balance-row">
          <div className="balance-item">
            <div className="balance-amount">${mockData.availableBalance.toFixed(2)}</div>
            <div className="balance-label">Available to Withdraw</div>
          </div>
          <div className="balance-item">
            <div className="pending-amount">${mockData.pendingAmounts.toFixed(2)}</div>
            <div className="balance-label">Pending Clearance</div>
          </div>
        </div>
        <button 
          className="btn withdraw-button"
          onClick={() => {}}
        >
          Withdraw Funds
        </button>
      </div>

      <div className="card section-card">
        <div className="payment-header">
          <div className="section-title">Recent Payments</div>
          <button className="view-all-link" onClick={() => {}}>
            View All
          </button>
        </div>
        
        {mockData.paymentHistory.map((payment) => (
          <div key={payment.id} className="payment-item">
            <div className="payment-info">
              <div className="payment-date">{payment.date}</div>
              <div className="payment-status">Payment #{payment.id.toString().padStart(3, '0')}</div>
            </div>
            <div className="payment-amount">
              <div className="amount-text">${payment.amount.toFixed(2)}</div>
              <div className={`status-text ${payment.status === 'Completed' ? 'status-completed' : ''}`}>
                {payment.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderStoreInfoTab = () => (
    <div>
      <div className="card section-card">
        <div className="section-title">Store Information</div>
        
        <div className="info-section">
          <div className="info-label">Store Name</div>
          <div className="info-value">{mockData.storeInfo.name}</div>
        </div>
        
        <div className="info-section">
          <div className="info-label">Description</div>
          <div className="info-value">{mockData.storeInfo.description}</div>
        </div>
        
        <div className="info-section">
          <div className="info-label">Seller Type</div>
          <div className="info-value">{mockData.storeInfo.sellerType}</div>
        </div>
        
        <div className="info-section">
          <div className="info-label">Verification Status</div>
          <div className={`info-value ${mockData.storeInfo.verificationStatus.toLowerCase()}`}>
            {mockData.storeInfo.verificationStatus}
          </div>
        </div>
        
        <button 
          className="btn btn-outline edit-button"
          onClick={() => {}}
        >
          Edit Store Info
        </button>
      </div>

      <div className="card section-card">
        <div className="section-title">Store Performance</div>
        
        <div className="performance-stats">
          <div className="stat-box">
            <div className="stat-number">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">127</div>
            <div className="stat-label">Total Sales</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">98%</div>
            <div className="stat-label">Fulfillment Rate</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderVerificationTab = () => (
    <div>
      <div className="card section-card">
        <div className="section-title">Account Verification</div>
        
        <div className="verification-status">
          <div className="verification-title">Current Status: {mockData.storeInfo.verificationStatus}</div>
          <div className="verification-description">
            Verification unlocks higher selling limits and access to advanced features.
          </div>
        </div>
        
        <div className="benefits-list">
          <div className="benefits-title">Verification Benefits:</div>
          <div className="benefit-item">
            <div className="benefit-icon">✓</div>
            <div className="benefit-text">Higher selling limits</div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">✓</div>
            <div className="benefit-text">Advanced analytics</div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">✓</div>
            <div className="benefit-text">Priority support</div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">✓</div>
            <div className="benefit-text">Marketing tools</div>
          </div>
        </div>
        
        {mockData.storeInfo.verificationStatus !== 'Verified' && (
          <button 
            className="btn verify-button"
            onClick={() => {}}
          >
            Start Verification
          </button>
        )}
      </div>

      <div className="card limits-card">
        <div className="section-title">Current Limits</div>
        
        <div className="limit-item">
          <div className="limit-label">Monthly Sales Limit</div>
          <div className="limit-value">$5,000</div>
        </div>
        
        <div className="limit-item">
          <div className="limit-label">Product Listing Limit</div>
          <div className="limit-value">50 Products</div>
        </div>
        
        <div className="limit-item">
          <div className="limit-label">Withdrawal Frequency</div>
          <div className="limit-value">Weekly</div>
        </div>
        
        <div className="limits-note">
          Verification increases these limits significantly.
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'Earnings':
        return renderEarningsTab()
      case 'Store Info':
        return renderStoreInfoTab()
      case 'Verification':
        return renderVerificationTab()
      default:
        return renderEarningsTab()
    }
  }

  return (
    <div className="seller-account-container">
      <div className="header">
        <div className="header-title">Account</div>
        <div className="header-subtitle">Manage your earnings and store information</div>
      </div>

      <div className="tab-container">
        {['Earnings', 'Store Info', 'Verification'].map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active-tab' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            <span className={`tab-text ${activeTab === tab ? 'active-tab-text' : ''}`}>
              {tab}
            </span>
          </button>
        ))}
      </div>

      {renderContent()}
    </div>
  )
}

export default SellerAccountScreen
