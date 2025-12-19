export interface EmployeeDetails {
  name: string
  email: string
  department: string
  designation: string
  experience: string
}

export interface QuestionnaireResponse {
  id?: string
  employeeDetails: EmployeeDetails
  responses: {
    q1: string // Awareness of AI
    q2: string // Understanding of AI
    q3: string // Current use of AI
    q4: string // AI tools used
    q5: string // Potential applications
    q6: string // Training interest
    q7: string // Concerns about AI
    q8: string // Impact on job
    q9: string // Support needed
    q10: string // Additional comments
  }
  submittedAt: Date
}

export interface AnalyticsData {
  totalResponses: number
  awarenessDistribution: Record<string, number>
  understandingDistribution: Record<string, number>
  currentUseDistribution: Record<string, number>
  trainingInterestDistribution: Record<string, number>
  impactDistribution: Record<string, number>
  departmentDistribution: Record<string, number>
  aiToolsUsed: Record<string, number>
}
