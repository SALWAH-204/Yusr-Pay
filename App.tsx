import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { AuthenticationScreen } from './components/AuthenticationScreen'
import { PilgrimDashboard } from './components/PilgrimDashboard'
import { BusinessDashboard } from './components/BusinessDashboard'
import { AdminDashboard } from './components/AdminDashboard'
import { LoadingScreen } from './components/LoadingScreen'
import { IntroAnimation } from './components/IntroAnimation'
import { LanguageProvider } from './utils/language/LanguageContext'
import { supabase } from './utils/supabase/client'

export default function App() {
  const [currentView, setCurrentView] = useState<'intro' | 'loading' | 'auth' | 'dashboard'>('intro')
  const [user, setUser] = useState<User | null>(null)
  const [userType, setUserType] = useState<'pilgrim' | 'business' | 'admin' | null>(null)
  const [introCompleted, setIntroCompleted] = useState(false)

  useEffect(() => {
    // Check session after intro completes
    if (introCompleted) {
      checkSession()
    }
  }, [introCompleted])

  useEffect(() => {
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUser(session.user)
        setUserType(session.user.user_metadata?.user_type || 'pilgrim')
        setCurrentView('dashboard')
      } else {
        setUser(null)
        setUserType(null)
        if (currentView === 'dashboard') {
          setCurrentView('auth')
        }
      }
    })

    return () => subscription.unsubscribe()
  }, [currentView])

  const checkSession = async () => {
    setCurrentView('loading')
    
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session?.user) {
      setUser(session.user)
      setUserType(session.user.user_metadata?.user_type || 'pilgrim')
      setCurrentView('dashboard')
    } else {
      setCurrentView('auth')
    }
  }

  const handleIntroComplete = () => {
    setIntroCompleted(true)
  }

  const handleAuthSuccess = (user: User) => {
    setUser(user)
    setUserType(user.user_metadata?.user_type || 'pilgrim')
    setCurrentView('dashboard')
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setCurrentView('auth')
  }

  // Show intro animation first
  if (currentView === 'intro') {
    return (
      <LanguageProvider>
        <IntroAnimation onComplete={handleIntroComplete} />
      </LanguageProvider>
    )
  }

  if (currentView === 'loading') {
    return (
      <LanguageProvider>
        <LoadingScreen />
      </LanguageProvider>
    )
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366]">
        {currentView === 'auth' && (
          <AuthenticationScreen onAuthSuccess={handleAuthSuccess} />
        )}
        
        {currentView === 'dashboard' && user && (
          <>
            {userType === 'pilgrim' && (
              <PilgrimDashboard user={user} onLogout={handleLogout} />
            )}
            {userType === 'business' && (
              <BusinessDashboard user={user} onLogout={handleLogout} />
            )}
            {userType === 'admin' && (
              <AdminDashboard user={user} onLogout={handleLogout} />
            )}
          </>
        )}
      </div>
    </LanguageProvider>
  )
}