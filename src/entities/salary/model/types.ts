export interface ISalary {
  id: string | number
  employee_id: string | number
  employee_name: string
  salon_id: string | number
  salon_name: string
  salon_admin: string
  total_salary: number
  calculated_at: string
  period_start: string
  period_end: string
}

export interface ISalaryCalculationData {
  employee_id: string | number
  period_start: string
  period_end: string
  revenue: number
  shifts_count: number
  hire_date: string
  experience: string
  personal_sales: number
  sales_percent: number
  shift_rate: number
  smm_bonus: number
}

export interface ICalculatedSalary {
  total: number
  calculated_at: string
}

export type TSalaryCalculationFormData = {
  employee_id: string
  period_start: Date
  period_end: Date
  personal_sales: string
  sales_percent: string
  shift_rate: string
  smm_bonus: string
}
