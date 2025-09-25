import type { User, Activity, Institution, Analytics } from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@university.edu",
    name: "John Doe",
    role: "student",
    studentId: "CS2021001",
    department: "Computer Science",
    year: 3,
    avatar: "/student-avatar.png",
  },
  {
    id: "2",
    email: "prof.smith@university.edu",
    name: "Prof. Sarah Smith",
    role: "faculty",
    department: "Computer Science",
    avatar: "/professor-avatar.png",
  },
  {
    id: "3",
    email: "admin@university.edu",
    name: "Admin User",
    role: "admin",
    avatar: "/admin-avatar.png",
  },
]

export const mockActivities: Activity[] = [
  {
    id: "1",
    studentId: "1",
    title: "National Hackathon 2024",
    description: "Participated in 48-hour hackathon and developed an AI-powered healthcare solution",
    category: "technical",
    date: "2024-03-15",
    organizer: "TechCorp India",
    status: "approved",
    evidence: [
      {
        id: "1",
        activityId: "1",
        fileName: "hackathon_certificate.pdf",
        fileUrl: "/hackathon-certificate.jpg",
        fileType: "application/pdf",
        uploadedAt: "2024-03-16T10:00:00Z",
        extractedData: {
          title: "National Hackathon 2024",
          date: "2024-03-15",
          organizer: "TechCorp India",
        },
      },
    ],
    verifiedBy: "2",
    verificationDate: "2024-03-17T14:30:00Z",
    comments: "Excellent participation with innovative solution",
    tags: ["hackathon", "AI", "healthcare", "coding"],
    points: 100,
    createdAt: "2024-03-16T10:00:00Z",
  },
  {
    id: "2",
    studentId: "1",
    title: "Community Clean Drive",
    description: "Organized and led a community cleaning initiative in local neighborhood",
    category: "community",
    date: "2024-02-20",
    organizer: "Green Earth NGO",
    status: "pending",
    evidence: [
      {
        id: "2",
        activityId: "2",
        fileName: "community_service.jpg",
        fileUrl: "/community-service-volunteers.png",
        fileType: "image/jpeg",
        uploadedAt: "2024-02-21T09:00:00Z",
      },
    ],
    tags: ["community", "environment", "leadership"],
    points: 75,
    createdAt: "2024-02-21T09:00:00Z",
  },
]

export const mockInstitution: Institution = {
  id: "1",
  name: "University of Technology",
  code: "UOT",
  departments: ["Computer Science", "Electronics", "Mechanical", "Civil", "Chemical"],
  academicYears: [1, 2, 3, 4],
}

export const mockAnalytics: Analytics = {
  totalStudents: 1250,
  totalActivities: 3420,
  pendingVerifications: 45,
  categoryDistribution: {
    technical: 1200,
    sports: 800,
    cultural: 650,
    community: 420,
    academic: 250,
    leadership: 100,
  },
  monthlySubmissions: [
    { month: "Jan", count: 280 },
    { month: "Feb", count: 320 },
    { month: "Mar", count: 450 },
    { month: "Apr", count: 380 },
    { month: "May", count: 290 },
    { month: "Jun", count: 150 },
  ],
  topPerformers: [
    { studentId: "1", name: "John Doe", points: 850 },
    { studentId: "4", name: "Alice Johnson", points: 720 },
    { studentId: "7", name: "Mike Chen", points: 680 },
  ],
}
