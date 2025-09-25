export interface User {
  id: string
  email: string
  name: string
  role: "student" | "faculty" | "admin"
  studentId?: string
  department?: string
  year?: number
  avatar?: string
}

export interface Activity {
  id: string
  studentId: string
  title: string
  description: string
  category: "technical" | "sports" | "cultural" | "community" | "academic" | "leadership"
  date: string
  organizer: string
  status: "pending" | "approved" | "rejected"
  evidence: Evidence[]
  verifiedBy?: string
  verificationDate?: string
  comments?: string
  tags: string[]
  points: number
  createdAt: string
}

export interface Evidence {
  id: string
  activityId: string
  fileName: string
  fileUrl: string
  fileType: string
  uploadedAt: string
  extractedData?: {
    title?: string
    date?: string
    organizer?: string
  }
}

export interface Institution {
  id: string
  name: string
  code: string
  departments: string[]
  academicYears: number[]
}

export interface Analytics {
  totalStudents: number
  totalActivities: number
  pendingVerifications: number
  categoryDistribution: Record<string, number>
  monthlySubmissions: Array<{ month: string; count: number }>
  topPerformers: Array<{ studentId: string; name: string; points: number }>
}
