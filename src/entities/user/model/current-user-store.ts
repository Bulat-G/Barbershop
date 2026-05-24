import { create } from 'zustand'
import { TCurrentUserStore, TUser } from './types'
import { USER_COOKIE_NAME } from './constants'
import { cookieHandler } from '@/shared/libs/cookie'

export const getInitialUser = () => {
  const userCookie = cookieHandler.get<TUser>(USER_COOKIE_NAME)
  return userCookie
}

export const useCurrentUserStore = create<TCurrentUserStore>(set => ({
  user: getInitialUser(),
  setUser: user => set({ user }),
  deleteUser: () => {
    set({ user: null })
    cookieHandler.remove(USER_COOKIE_NAME, undefined, '/')
  }
}))
