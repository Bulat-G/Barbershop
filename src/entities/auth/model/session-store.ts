import { create } from 'zustand'
import { TSession, TSessionStore } from './types'
import { cookieHandler } from '@/shared/libs/cookie'
import { SESSION_COOKIE_NAME } from './constants'

export const getInitialSession = () => {
  const sessionCookie = cookieHandler.get<TSession>(SESSION_COOKIE_NAME)
  const hasUser = sessionCookie?.isAuth === true && sessionCookie.user
  return hasUser ? { isAuth: true, user: sessionCookie.user } : { isAuth: false, user: undefined }
}

export const useSessionStore = create<TSessionStore>(set => {
  return {
    ...getInitialSession(),
    setSessionFromCookie: (sessionInfo: TSession) => {
      set({ isAuth: sessionInfo.isAuth, user: sessionInfo.user })
    },
    clearSession: () => {
      set({ isAuth: false, user: undefined })
      cookieHandler.remove(SESSION_COOKIE_NAME, undefined, '/')
    }
  }
})
