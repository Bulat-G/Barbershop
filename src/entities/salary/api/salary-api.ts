import { ISalary, ICalculatedSalary, ISalaryCalculationData } from '../model/types'
import { apiRequest } from '@/shared/libs/api'
import type { TUser } from '@/entities/user'

// ===== ТИПЫ ДЛЯ САЛОНОВ ИЗ API =====

export type TSalonFromApi = {
  id: string
  name: string
  admin: {
    id: string
    full_name: string
  } | null
  crm_id: number | null
}

// ===== ФУНКЦИИ ДЛЯ ПОЛУЧЕНИЯ РЕАЛЬНЫХ ДАННЫХ ИЗ API =====

// Получение всех салонов для Superadmin
export const fetchAllSalons = async (): Promise<TSalonFromApi[]> => {
  try {
    const response = await apiRequest<TSalonFromApi[]>('/api/salons/')
    return response?.filter(salon => salon.id !== 'all_salons') || []
  } catch (error) {
    console.error('Ошибка при загрузке всех салонов:', error)
    return []
  }
}

// Получение конкретного салона по ID для Admin
export const fetchSalonById = async (salonId: string): Promise<TSalonFromApi | null> => {
  try {
    const response = await apiRequest<TSalonFromApi>(`/api/salons/${salonId}/`)
    return response
  } catch (error) {
    console.error(`Ошибка при загрузке салона ${salonId}:`, error)
    return null
  }
}

// Получение всех активных сотрудников (user)
export const fetchEmployees = async (salonId?: string): Promise<TUser[]> => {
  try {
    let url = '/api/users/?roles=user&is_active=true&limit=100'
    if (salonId) {
      url += `&salon_id=${salonId}`
    }
    const response = await apiRequest<{ results: TUser[] }>(url)
    return response?.results || []
  } catch (error) {
    console.error('Ошибка при загрузке сотрудников:', error)
    return []
  }
}

// Получение всех активных руководителей (admin_manager)
export const fetchAdmins = async (salonId?: string): Promise<TUser[]> => {
  try {
    let url = '/api/users/?roles=admin_manager&is_active=true&limit=100'
    if (salonId) {
      url += `&salon_id=${salonId}`
    }
    const response = await apiRequest<{ results: TUser[] }>(url)
    return response?.results || []
  } catch (error) {
    console.error('Ошибка при загрузке руководителей:', error)
    return []
  }
}

// ===== ОБЪЕДИНЕНИЕ ДАННЫХ ИЗ РАЗНЫХ ИСТОЧНИКОВ =====

// Получение информации о салонах из API салонов
export const extractSalonsInfo = (salonsFromApi: TSalonFromApi[]): { id: string; name: string; admin: string }[] => {
  return salonsFromApi
    .filter(salon => salon.id !== 'all_salons')
    .map(salon => ({
      id: salon.id,
      name: salon.name,
      admin: salon.admin?.full_name || 'Не назначен'
    }))
}

// Получение администраторов, привязанных к конкретному салону
export const getAdminsBySalonId = (admins: TUser[], salonId: string): TUser[] => {
  return admins.filter(admin => admin.salon?.id?.toString() === salonId)
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ ГЕНЕРАЦИИ ДАТ =====

// Функция для получения случайной даты в диапазоне
const getRandomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}

// Функция для форматирования даты в ISO строку
const formatDate = (date: Date): string => {
  return date.toISOString()
}

// Функция для генерации случайного периода (1 месяц)
const generateRandomPeriod = (baseDate: Date): { start: string; end: string } => {
  const startDate = new Date(baseDate)
  startDate.setDate(1)

  const endDate = new Date(startDate)
  endDate.setMonth(endDate.getMonth() + 1)
  endDate.setDate(0)

  return {
    start: formatDate(startDate),
    end: formatDate(endDate)
  }
}

// ===== ГЕНЕРАЦИЯ МОКОВЫХ ЗАРПЛАТ С РЕАЛЬНЫМИ ДАННЫМИ =====

// Кэш для реальных данных
let employeesCache: TUser[] = []
let adminsCache: TUser[] = []
let salonsCache: { id: string; name: string; admin: string }[] = []
let mockSalaries: ISalary[] = []

// Состояние загрузки
let dataLoaded = false
let dataLoadingPromise: Promise<void> | null = null

// Функция ожидания данных
export const waitForData = async (timeout = 5000): Promise<boolean> => {
  if (dataLoaded) return true

  const startTime = Date.now()
  while (!dataLoaded) {
    if (Date.now() - startTime > timeout) {
      console.warn('⏰ Таймаут ожидания данных')
      return false
    }
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  return true
}

// Инициализация кэша реальными данными
export const initRealDataCache = async (role: string, salonId?: string) => {
  try {
    let employees: TUser[] = []
    let admins: TUser[] = []
    let salonsFromApi: TSalonFromApi[] = []

    if (role === 'super_admin') {
      // Superadmin: загружаем все салоны и всех сотрудников
      ;[employees, admins, salonsFromApi] = await Promise.all([fetchEmployees(), fetchAdmins(), fetchAllSalons()])
      salonsCache = extractSalonsInfo(salonsFromApi)
    } else if (role === 'admin_manager' && salonId) {
      // Admin: загружаем только свой салон и сотрудников своего салона
      ;[employees, admins] = await Promise.all([fetchEmployees(salonId), fetchAdmins(salonId)])

      const salon = await fetchSalonById(salonId)
      if (salon) {
        salonsCache = extractSalonsInfo([salon])
      }
    }

    // Кэшируем сотрудников (user) - ТОЛЬКО тех, у кого есть салон
    employeesCache = employees.filter(emp => emp.salon !== null)
    adminsCache = admins
  } catch (error) {
    console.error('Ошибка при инициализации кэша:', error)
    employeesCache = []
    adminsCache = []
    salonsCache = []
  }
}

// Cоздание моковых зарплат с флагом загрузки
export const refreshMockSalaries = async (role: string, salonId?: string) => {
  dataLoaded = false
  dataLoadingPromise = (async () => {
    await initRealDataCache(role, salonId)
    mockSalaries = generateMockSalariesWithRealData(25)
    dataLoaded = true
  })()

  await dataLoadingPromise
  return mockSalaries
}

// Генерация моковых зарплат с реальными ID
const generateMockSalariesWithRealData = (quantity: number): ISalary[] => {
  if (employeesCache.length === 0 || salonsCache.length === 0) {
    return []
  }

  const employeesBySalonId: Record<string, TUser[]> = {}

  employeesCache.forEach(emp => {
    const salonId = emp.salon?.id?.toString()
    if (salonId) {
      if (!employeesBySalonId[salonId]) {
        employeesBySalonId[salonId] = []
      }
      employeesBySalonId[salonId].push(emp)
    }
  })

  const startDate = new Date(2025, 5, 1)
  const endDate = new Date()
  const salaries: ISalary[] = []

  for (let i = 0; i < quantity; i++) {
    const salonIndex = Math.floor(Math.random() * salonsCache.length)
    const salon = salonsCache[salonIndex]
    const salonEmployees = employeesBySalonId[salon.id] || []

    if (salonEmployees.length === 0) continue

    const employeeIndex = Math.floor(Math.random() * salonEmployees.length)
    const employee = salonEmployees[employeeIndex]
    const randomDate = getRandomDate(startDate, endDate)
    const period = generateRandomPeriod(randomDate)
    const calculatedAt = getRandomDate(new Date(period.start), endDate)

    salaries.push({
      id: i + 1,
      employee_id: employee.id,
      employee_name: employee.full_name,
      salon_id: salon.id,
      salon_name: salon.name,
      salon_admin: salon.admin,
      total_salary: Math.floor(Math.random() * 200000) + 50000,
      calculated_at: formatDate(calculatedAt),
      period_start: period.start,
      period_end: period.end
    })
  }

  return salaries.sort((a, b) => new Date(b.calculated_at).getTime() - new Date(a.calculated_at).getTime())
}

// ===== ОСНОВНЫЕ ФУНКЦИИ API =====

export const getAllSalaries = async (params?: {
  salon_id?: string
  employee_id?: string
  start_date?: string
  end_date?: string
}) => {
  // Ждем загрузки данных, если они ещё не готовы
  if (!dataLoaded) {
    await waitForData()
  }

  await new Promise(resolve => setTimeout(resolve, 300))

  if (mockSalaries.length === 0) {
    return []
  }

  // Начинаем с полного списка
  let filtered = [...mockSalaries]

  // Применяем фильтр по салону
  if (params?.salon_id && params.salon_id !== 'all') {
    filtered = filtered.filter(s => s.salon_id.toString() === params.salon_id)
  }

  // Применяем фильтр по сотруднику
  if (params?.employee_id && params.employee_id !== 'all') {
    filtered = filtered.filter(s => s.employee_id.toString() === params.employee_id)
  }

  // Применяем фильтр по датам
  if (params?.start_date) {
    filtered = filtered.filter(s => new Date(s.period_end) >= new Date(params.start_date || ''))
  }

  if (params?.end_date) {
    filtered = filtered.filter(s => new Date(s.period_start) <= new Date(params.end_date || ''))
  }

  return filtered
}

export const getSalaryById = async (id: string): Promise<ISalary> => {
  await new Promise(resolve => setTimeout(resolve, 200))
  const salary = mockSalaries.find(s => s.id.toString() === id)
  if (!salary) throw new Error('Зарплата не найдена')
  return salary
}

export const calculateSalary = async (data: ISalaryCalculationData): Promise<ICalculatedSalary> => {
  await new Promise(resolve => setTimeout(resolve, 500))

  const salesPart = data.personal_sales * (data.sales_percent / 100)
  const shiftsPart = data.shift_rate * data.shifts_count
  const total = salesPart + shiftsPart + data.smm_bonus

  return {
    total: Math.round(total),
    calculated_at: new Date().toISOString()
  }
}

export const getEmployeeCalculationData = async () => {
  await new Promise(resolve => setTimeout(resolve, 400))

  const hireDate = new Date(2022, 5, 15)
  const today = new Date()
  const experienceYears = today.getFullYear() - hireDate.getFullYear()
  const experienceMonths = today.getMonth() - hireDate.getMonth()
  const totalMonths = experienceYears * 12 + experienceMonths

  return {
    revenue: 1250000,
    shifts_count: 18,
    hire_date: hireDate.toISOString(),
    experience: `${Math.floor(totalMonths / 12)} г ${totalMonths % 12} мес`
  }
}

export const getEmployees = () => employeesCache
export const getAdmins = () => adminsCache
export const getAdminsBySalon = (salonId: string) => getAdminsBySalonId(adminsCache, salonId)
export const getSalons = () => salonsCache
