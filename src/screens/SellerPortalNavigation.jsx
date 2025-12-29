import React, { useState } from 'react'
import SellerBottomNavigation from './navigation/SellerBottomNavigation.jsx'

// Import seller portal screens (converted to web components)
import SellerHomeScreen from './nav_screens/SellerHomeScreen.jsx'
import SellerStoreScreen from './nav_screens/SellerStoreScreen.jsx'
import SellerAccountScreen from './nav_screens/SellerAccountScreen.jsx'
import SellerMoreScreen from './nav_screens/SellerMoreScreen.jsx'

function SellerPortalNavigation() {
  const [activeScreen, setActiveScreen] = useState('home')

  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <SellerHomeScreen />
      case 'store':
        return <SellerStoreScreen />
      case 'account':
        return <SellerAccountScreen />
      case 'more':
        return <SellerMoreScreen />
      default:
        return <SellerHomeScreen />
    }
  }

  return (
    <div className="seller-portal-container">
      <SellerBottomNavigation activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      <div className="seller-screen-container">
        {renderCurrentScreen()}
      </div>
    </div>
  )
}

// Helper function to navigate to Home after SellerRules completion
export const completeOnboarding = () => {
  // In a real app, this would save onboarding status and trigger navigation
  console.log('Onboarding completed! Navigating to Home...')
}

// Export individual screen exports for backward compatibility
export {
  SellerHomeScreen,
  SellerStoreScreen,
  SellerAccountScreen,
  SellerMoreScreen
}

export default SellerPortalNavigation
