"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  GraduationCap,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  PieChart,
  Download,
  Settings,
  Shield,
} from "lucide-react"
import { mockAnalytics, mockUsers } from "@/lib/mock-data"
import { AnalyticsChart } from "./analytics-chart"
import { UserManagement } from "./user-management"
import { SystemSettings } from "./system-settings"
import { InstitutionalReports } from "./institutional-reports"
import { AIInsightsPanel } from "./ai-insights-panel"

export function AdminDashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("6months")
  const analytics = mockAnalytics

  // Calculate additional metrics
  const activeStudents = mockUsers.filter((u) => u.role === "student").length
  const facultyCount = mockUsers.filter((u) => u.role === "faculty").length
  const avgActivitiesPerStudent = Math.round(analytics.totalActivities / activeStudents)
  const verificationRate = Math.round(
    ((analytics.totalActivities - analytics.pendingVerifications) / analytics.totalActivities) * 100,
  )

  // Risk analysis - students with very low activity
  const atRiskStudents = Math.floor(activeStudents * 0.15) // 15% at risk
  const highPerformers = analytics.topPerformers.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-slate-400 mt-1">System overview and institutional analytics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-slate-600 bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Settings className="mr-2 h-4 w-4" />
            System Settings
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Total Students</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{analytics.totalStudents}</div>
            <p className="text-xs text-slate-400">
              <span className="text-green-400">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Total Activities</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{analytics.totalActivities}</div>
            <p className="text-xs text-slate-400">
              <span className="text-green-400">+8%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Verification Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{verificationRate}%</div>
            <Progress value={verificationRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">At-Risk Students</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{atRiskStudents}</div>
            <p className="text-xs text-slate-400">Low activity levels</p>
          </CardContent>
        </Card>
      </div>

      {/* System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Server Status</span>
              <Badge className="bg-green-900/20 text-green-400 border-green-600">Online</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Database</span>
              <Badge className="bg-green-900/20 text-green-400 border-green-600">Healthy</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">AI Services</span>
              <Badge className="bg-green-900/20 text-green-400 border-green-600">Active</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Storage</span>
              <div className="flex items-center gap-2">
                <Progress value={68} className="w-16" />
                <span className="text-xs text-slate-400">68%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-400" />
              User Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Active Students</span>
              <span className="text-white font-semibold">{activeStudents}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Faculty Members</span>
              <span className="text-white font-semibold">{facultyCount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Avg Activities/Student</span>
              <span className="text-white font-semibold">{avgActivitiesPerStudent}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">High Performers</span>
              <span className="text-white font-semibold">{highPerformers}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
              Alerts & Issues
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-yellow-900/20 border border-yellow-800 rounded-lg">
              <p className="text-yellow-300 text-sm font-medium">Pending Verifications</p>
              <p className="text-xs text-slate-400">{analytics.pendingVerifications} activities awaiting review</p>
            </div>
            <div className="p-3 bg-red-900/20 border border-red-800 rounded-lg">
              <p className="text-red-300 text-sm font-medium">At-Risk Students</p>
              <p className="text-xs text-slate-400">{atRiskStudents} students with low activity</p>
            </div>
            <div className="p-3 bg-blue-900/20 border border-blue-800 rounded-lg">
              <p className="text-blue-300 text-sm font-medium">System Update</p>
              <p className="text-xs text-slate-400">New AI features available</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Panel */}
      <AIInsightsPanel />

      {/* Main Content Tabs */}
      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-slate-700">
            <Users className="mr-2 h-4 w-4" />
            User Management
          </TabsTrigger>
          <TabsTrigger value="reports" className="data-[state=active]:bg-slate-700">
            <PieChart className="mr-2 h-4 w-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-slate-700">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          {/* Activity Trends */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-white">Activity Submission Trends</CardTitle>
                  <CardDescription className="text-slate-400">Monthly activity submissions over time</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={selectedTimeRange === "3months" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTimeRange("3months")}
                  >
                    3M
                  </Button>
                  <Button
                    variant={selectedTimeRange === "6months" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTimeRange("6months")}
                  >
                    6M
                  </Button>
                  <Button
                    variant={selectedTimeRange === "1year" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTimeRange("1year")}
                  >
                    1Y
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <AnalyticsChart data={analytics.monthlySubmissions} />
            </CardContent>
          </Card>

          {/* Category Distribution & Top Performers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Activity Categories</CardTitle>
                <CardDescription className="text-slate-400">Distribution across activity types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(analytics.categoryDistribution).map(([category, count]) => {
                    const percentage = Math.round((count / analytics.totalActivities) * 100)
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300 capitalize">{category}</span>
                          <span className="text-slate-400">
                            {count} ({percentage}%)
                          </span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Top Performers</CardTitle>
                <CardDescription className="text-slate-400">Students with highest activity points</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topPerformers.map((student, index) => (
                    <div key={student.studentId} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-white font-medium">{student.name}</p>
                          <p className="text-xs text-slate-400">ID: {student.studentId}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-yellow-600 text-yellow-400">
                        {student.points} pts
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Department Performance */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Department Performance</CardTitle>
              <CardDescription className="text-slate-400">Activity participation by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {["Computer Science", "Electronics", "Mechanical", "Civil", "Chemical"].map((dept) => {
                  const activities = Math.floor(Math.random() * 500) + 200
                  const students = Math.floor(Math.random() * 200) + 100
                  const avgPerStudent = Math.round(activities / students)
                  return (
                    <div key={dept} className="p-4 bg-slate-700/50 rounded-lg">
                      <h4 className="text-white font-medium mb-2">{dept}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Students:</span>
                          <span className="text-white">{students}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Activities:</span>
                          <span className="text-white">{activities}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Avg/Student:</span>
                          <span className="text-white">{avgPerStudent}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <UserManagement />
        </TabsContent>

        <TabsContent value="reports">
          <InstitutionalReports />
        </TabsContent>

        <TabsContent value="settings">
          <SystemSettings />
        </TabsContent>
      </Tabs>
    </div>
  )
}
