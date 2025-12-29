import React from 'react'
import './SellerMoreScreen.css'

// Mock data - will be replaced with real data later
const mockAnnouncements = [
  { id: 1, title: 'New Feature: Advanced Analytics', date: '2024-01-15', isNew: true },
  { id: 2, title: 'Holiday Shipping Guidelines', date: '2024-01-10', isNew: false },
  { id: 3, title: 'Seller Community Update', date: '2024-01-05', isNew: false }
]

const mockResources = [
  { id: 1, title: 'Seller Handbook', description: 'Complete guide to selling on Auri', icon: '📚' },
  { id: 2, title: 'Video Tutorials', description: 'Step-by-step video guides', icon: '🎥' },
  { id: 3, title: 'Best Practices', description: 'Tips for successful selling', icon: '💡' },
]

function SellerMoreScreen() {
  const handleSupportPress = () => {
    alert('Support functionality will be implemented')
  }

  const handleSignOutPress = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      // Handle sign out logic here
      console.log('Signing out...')
    }
  }

  const renderSupportSection = () => (
    <div className="card section-card">
      <div className="section-title">Support & Help</div>
      
      <button className="menu-item" onClick={handleSupportPress}>
        <div className="menu-icon">📞</div>
        <div className="menu-content">
          <div className="menu-title">Contact Support</div>
          <div className="menu-description">Get help with your account or orders</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">💬</div>
        <div className="menu-content">
          <div className="menu-title">Live Chat</div>
          <div className="menu-description">Chat with our support team</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">❓</div>
        <div className="menu-content">
          <div className="menu-title">FAQ</div>
          <div className="menu-description">Find answers to common questions</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
    </div>
  )

  const renderAnnouncementsSection = () => (
    <div className="card section-card">
      <div className="section-header">
        <div className="section-title">Announcements</div>
        <button className="view-all-link">
          View All
        </button>
      </div>
      
      {mockAnnouncements.map((announcement) => (
        <button key={announcement.id} className="announcement-item">
          <div className="announcement-content">
            <div className="announcement-header">
              <div className="announcement-title">{announcement.title}</div>
              {announcement.isNew && (
                <div className="new-badge">
                  <div className="new-badge-text">NEW</div>
                </div>
              )}
            </div>
            <div className="announcement-date">{announcement.date}</div>
          </div>
          <div className="menu-arrow">›</div>
        </button>
      ))}
    </div>
  )

  const renderResourcesSection = () => (
    <div className="card section-card">
      <div className="section-title">Resources</div>
      
      {mockResources.map((resource) => (
        <button key={resource.id} className="menu-item">
          <div className="menu-icon">{resource.icon}</div>
          <div className="menu-content">
            <div className="menu-title">{resource.title}</div>
            <div className="menu-description">{resource.description}</div>
          </div>
          <div className="menu-arrow">›</div>
        </button>
      ))}
    </div>
  )

  const renderPreferencesSection = () => (
    <div className="card section-card">
      <div className="section-title">Preferences</div>
      
      <button className="menu-item">
        <div className="menu-icon">🔔</div>
        <div className="menu-content">
          <div className="menu-title">Notifications</div>
          <div className="menu-description">Manage your notification settings</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">🌐</div>
        <div className="menu-content">
          <div className="menu-title">Language & Region</div>
          <div className="menu-description">English (US)</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">🎨</div>
        <div className="menu-content">
          <div className="menu-title">Appearance</div>
          <div className="menu-description">Theme and display settings</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
    </div>
  )

  const renderAccountSection = () => (
    <div className="card section-card">
      <div className="section-title">Account</div>
      
      <button className="menu-item">
        <div className="menu-icon">👤</div>
        <div className="menu-content">
          <div className="menu-title">Profile Settings</div>
          <div className="menu-description">Update your personal information</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">🔒</div>
        <div className="menu-content">
          <div className="menu-title">Security</div>
          <div className="menu-description">Password and security settings</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
      
      <button className="menu-item">
        <div className="menu-icon">🏪</div>
        <div className="menu-content">
          <div className="menu-title">Store Settings</div>
          <div className="menu-description">Manage your store preferences</div>
        </div>
        <div className="menu-arrow">›</div>
      </button>
    </div>
  )

  const renderSignOutSection = () => (
    <div className="card section-card sign-out-card">
      <button className="sign-out-button" onClick={handleSignOutPress}>
        <div className="sign-out-content">
          <div className="sign-out-icon">🚪</div>
          <div className="sign-out-text">Sign Out</div>
        </div>
      </button>
    </div>
  )

  return (
    <div className="seller-more-container">
      <div className="header">
        <div className="header-title">More</div>
        <div className="header-subtitle">Support, resources, and account settings</div>
      </div>

      {renderSupportSection()}
      {renderAnnouncementsSection()}
      {renderResourcesSection()}
      {renderPreferencesSection()}
      {renderAccountSection()}
      {renderSignOutSection()}
      
      <div className="footer">
        <div className="footer-text">Auri Seller Portal v1.0</div>
        <div className="footer-text">© 2024 Auri. All rights reserved.</div>
      </div>
    </div>
  )
}

export default SellerMoreScreen
