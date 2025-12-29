import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import LoadingGradientScreen from './screens/LoadingGradientScreen'
import SellerSignInScreen from './screens/SellerSignInScreen'
import SellerTypeSelectionScreen from './screens/SellerTypeSelectionScreen'
import SellerQuestionnaireScreen from './screens/SellerQuestionnaireScreen'
import SellerRules from './screens/SellerRules'
import SellerPortalNavigation from './screens/SellerPortalNavigation.jsx'
import './App.css'

function App() {
  const [onboardingComplete, setOnboardingComplete] = useState(() => {
    // Load from localStorage on initial render
    return localStorage.getItem('onboardingComplete') === 'true'
  })
  const location = useLocation()
  const navigate = useNavigate()

  // Save to localStorage whenever onboardingComplete changes
  useEffect(() => {
    localStorage.setItem('onboardingComplete', onboardingComplete.toString())
  }, [onboardingComplete])

  // Onboarding completion is now handled manually in SellerRules component

  // Redirect to onboarding if not complete
  if (!onboardingComplete && location.pathname.startsWith('/seller-portal')) {
    return <Navigate to="/" replace />
  }

  // Redirect to seller portal if complete and trying to access onboarding
  if (onboardingComplete && ['/', '/signin', '/select-type', '/questionnaire', '/rules'].includes(location.pathname)) {
    return <Navigate to="/seller-portal" replace />
  }

  return (
    <Routes>
      {/* Onboarding Flow - Available until completion */}
      <Route path="/" element={<LoadingGradientScreen />} />
      <Route path="/signin" element={<SellerSignInScreen />} />
      <Route path="/select-type" element={<SellerTypeSelectionScreen />} />
      <Route path="/questionnaire" element={<SellerQuestionnaireScreen />} />
      <Route path="/rules" element={<SellerRules />} />
      
      {/* Seller Portal - Available after completion */}
      <Route path="/seller-portal" element={<SellerPortalNavigation />} />
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
