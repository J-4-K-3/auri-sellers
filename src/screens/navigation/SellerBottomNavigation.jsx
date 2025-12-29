import React, { useState, useEffect } from 'react'
import { FiHome, FiShoppingBag, FiUser, FiMoreHorizontal } from 'react-icons/fi'
import './SellerBottomNavigation.css'

// Icons using react-icons/fi (Feather icons)
const icons = {
  home: FiHome,
  store: FiShoppingBag,
  account: FiUser,
  more: FiMoreHorizontal
}

function SellerBottomNavigation({ activeScreen, onScreenChange }) {
  const [isLargeScreen, setIsLargeScreen] = useState(false)

  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'store', label: 'Store' },
    { key: 'account', label: 'Account' },
    { key: 'more', label: 'More' }
  ]

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth > 768)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  const handleNavigation = (key) => {
    onScreenChange(key)
  }

  if (isLargeScreen) {
    // Render as sidebar for larger screens
    return (
      <div className="seller-sidebar-navigation">
        {navItems.map((item) => {
          const IconComponent = icons[item.key]
          return (
            <button
              key={item.key}
              className={`sidebar-nav-item ${activeScreen === item.key ? 'active' : ''}`}
              onClick={() => handleNavigation(item.key)}
            >
              <IconComponent className="sidebar-nav-icon" />
              <div className="sidebar-nav-label">{item.label}</div>
            </button>
          )
        })}
      </div>
    )
  }

  // Render as bottom navigation for smaller screens
  return (
    <div className="seller-bottom-navigation">
      {navItems.map((item) => {
        const IconComponent = icons[item.key]
        return (
          <button
            key={item.key}
            className={`nav-item ${activeScreen === item.key ? 'active' : ''}`}
            onClick={() => handleNavigation(item.key)}
          >
            <div className="nav-icon"><IconComponent /></div>
            <div className="nav-label">{item.label}</div>
          </button>
        )
      })}
    </div>
  )
}

export default SellerBottomNavigation
