// Пример использования:

// Сохранение объекта в куки
// cookieHandler.set('user', {
//   id: 123,
//   name: 'John Doe',
//   email: 'john@example.com'
// }, {
// maxAge: 3600, // 1 час
//   path: '/',
//   secure: true,
//   sameSite: 'Lax'
// });

// Получение объекта из куки
// const user = cookieHandler.get('user');

// Удаление куки
// cookieHandler.remove('user', undefined, '/');

interface CookieOptions {
  expires?: Date | string
  maxAge?: number
  domain?: string
  path?: string
  secure?: boolean
  sameSite?: 'Strict' | 'Lax' | 'None'
}

export const cookieHandler = {
  get<T extends object>(name: string): T | null {
    const cookieValue = document.cookie.split('; ').find(row => row.startsWith(`${name}=`))

    if (!cookieValue) {
      return null
    }

    try {
      const value = cookieValue.split('=')[1]
      return JSON.parse(decodeURIComponent(value))
    } catch (error) {
      console.error(`Ошибка при десериализации куки ${name}:`, error)
      return null
    }
  },
  set(name: string, value: object, options: CookieOptions = {}): void {
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(JSON.stringify(value))}`

    if (options.expires) {
      cookieString += `; expires=${options.expires instanceof Date ? options.expires.toUTCString() : options.expires}`
    }

    if (options.maxAge) {
      const expiresDate = new Date()
      expiresDate.setTime(expiresDate.getTime() + options.maxAge * 1000)
      cookieString += `; expires=${expiresDate.toUTCString()}`
    }

    if (options.domain) {
      cookieString += `; domain=${options.domain}`
    }

    if (options.path) {
      cookieString += `; path=${options.path}`
    }

    if (options.secure) {
      cookieString += '; secure'
    }

    if (options.sameSite) {
      cookieString += `; SameSite=${options.sameSite}`
    }

    document.cookie = cookieString
  },
  remove(name: string, domain?: string, path?: string): void {
    let cookieString = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT`

    if (domain) {
      cookieString += `; domain=${domain}`
    }

    if (path) {
      cookieString += `; path=${path}`
    }

    document.cookie = cookieString
  }
}
