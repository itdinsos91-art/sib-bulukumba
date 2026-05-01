'use client'

import { useState, useEffect, useCallback } from 'react'

export interface User {
  id: string
  email: string
  name: string | null
  role: string
  opd: string | null
  position: string | null
  avatar: string | null
  phone: string | null
  isActive: boolean
  createdAt: Date
}

export interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
  authenticated: boolean
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
    authenticated: false,
  })

  // Fetch current user session
  const fetchUser = useCallback(async () => {
    try {
      const response = await fetch('/api/auth/me')

      if (response.ok) {
        const data = await response.json()
        setState({
          user: data.user,
          loading: false,
          error: null,
          authenticated: data.authenticated,
        })
      } else {
        setState({
          user: null,
          loading: false,
          error: null,
          authenticated: false,
        })
      }
    } catch (error) {
      console.error('Failed to fetch user:', error)
      setState({
        user: null,
        loading: false,
        error: 'Failed to fetch user session',
        authenticated: false,
      })
    }
  }, [])

  // Login function
  const login = useCallback(async (email: string, password: string, role: string) => {
    setState({ ...state, loading: true, error: null })

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, role }),
      })

      const data = await response.json()

      if (!response.ok) {
        setState({
          ...state,
          loading: false,
          error: data.error || 'Login failed',
          authenticated: false,
        })
        return { success: false, error: data.error }
      }

      setState({
        user: data.user,
        loading: false,
        error: null,
        authenticated: true,
      })

      return { success: true, user: data.user }
    } catch (error) {
      console.error('Login error:', error)
      setState({
        ...state,
        loading: false,
        error: 'An error occurred during login',
        authenticated: false,
      })
      return { success: false, error: 'An error occurred' }
    }
  }, [state])

  // Logout function
  const logout = useCallback(async () => {
    setState({ ...state, loading: true })

    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      })

      if (response.ok) {
        setState({
          user: null,
          loading: false,
          error: null,
          authenticated: false,
        })
      }
    } catch (error) {
      console.error('Logout error:', error)
      // Even if logout fails, clear local state
      setState({
        user: null,
        loading: false,
        error: null,
        authenticated: false,
      })
    }
  }, [state])

  // Check if user has specific role
  const hasRole = useCallback((roles: string[]) => {
    return state.user ? roles.includes(state.user.role) : false
  }, [state.user])

  // Refresh user data
  const refreshUser = useCallback(() => {
    fetchUser()
  }, [fetchUser])

  // Fetch user on mount
  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  return {
    ...state,
    login,
    logout,
    hasRole,
    refreshUser,
  }
}
