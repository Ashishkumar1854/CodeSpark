"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, CheckCircle, XCircle, Search, Filter, Users, TrendingUp } from "lucide-react"
import { mockActivities } from "@/lib/mock-data"
import type { Activity } from "@/lib/types"
import { VerificationCard } from "./verification-card"
import { ActivityDetailModal } from "./activity-detail-modal"
import { AIInsightsPanel } from "./ai-insights-panel"

export function FacultyDashboard() {
  const [activities] = useState<Activity[]>(mockActivities)
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Calculate statistics
  const pendingCount = activities.filter((a) => a.status === "pending").length
  const approvedCount = activities.filter((a) => a.status === "approved").length
  const rejectedCount = activities.filter((a) => a.status === "rejected").length
  const totalStudents = new Set(activities.map((a) => a.studentId)).size

  // Filter activities
  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.organizer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || activity.status === statusFilter
    const matchesCategory = categoryFilter === "all" || activity.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  const pendingActivities = filteredActivities.filter((a) => a.status === "pending")
  const recentlyVerified = filteredActivities.filter((a) => a.status !== "pending").slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Faculty Dashboard</h1>
        <p className="text-slate-400 mt-1">Review and verify student activities</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{pendingCount}</div>
            <p className="text-xs text-slate-400">Awaiting verification</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{approvedCount}</div>
            <p className="text-xs text-slate-400">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Active Students</CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalStudents}</div>
            <p className="text-xs text-slate-400">Submitted activities</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Avg Response Time</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">2.3</div>
            <p className="text-xs text-slate-400">Days</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search activities, students, or organizers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="technical">Technical</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="cultural">Cultural</SelectItem>
                <SelectItem value="community">Community</SelectItem>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="leadership">Leadership</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights Panel */}
      <AIInsightsPanel />

      {/* Main Content Tabs */}
      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="pending" className="data-[state=active]:bg-slate-700">
            Pending Review ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="all" className="data-[state=active]:bg-slate-700">
            All Activities
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">Activities Awaiting Review</h2>
            <Badge variant="outline" className="border-yellow-600 text-yellow-400">
              <Clock className="mr-1 h-3 w-3" />
              {pendingCount} Pending
            </Badge>
          </div>

          <div className="grid gap-4">
            {pendingActivities.map((activity) => (
              <VerificationCard
                key={activity.id}
                activity={activity}
                onViewDetails={() => setSelectedActivity(activity)}
              />
            ))}
          </div>

          {pendingActivities.length === 0 && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-300 mb-2">All caught up!</h3>
                <p className="text-slate-500 text-center">No activities pending review at the moment</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">All Activities</h2>
            <div className="flex gap-2">
              <Badge variant="outline" className="border-green-600 text-green-400">
                <CheckCircle className="mr-1 h-3 w-3" />
                {approvedCount} Approved
              </Badge>
              <Badge variant="outline" className="border-red-600 text-red-400">
                <XCircle className="mr-1 h-3 w-3" />
                {rejectedCount} Rejected
              </Badge>
            </div>
          </div>

          <div className="grid gap-4">
            {filteredActivities.map((activity) => (
              <VerificationCard
                key={activity.id}
                activity={activity}
                onViewDetails={() => setSelectedActivity(activity)}
                showStudent={true}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Verification Statistics</CardTitle>
                <CardDescription className="text-slate-400">Your review activity this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Total Reviewed</span>
                    <span className="text-white font-semibold">{approvedCount + rejectedCount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Approval Rate</span>
                    <span className="text-green-400 font-semibold">
                      {Math.round((approvedCount / Math.max(approvedCount + rejectedCount, 1)) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Avg. Review Time</span>
                    <span className="text-blue-400 font-semibold">2.3 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Category Distribution</CardTitle>
                <CardDescription className="text-slate-400">Activities by category this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["technical", "sports", "cultural", "community", "academic", "leadership"].map((category) => {
                    const count = activities.filter((a) => a.category === category).length
                    const percentage = Math.round((count / Math.max(activities.length, 1)) * 100)
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300 capitalize">{category}</span>
                          <span className="text-slate-400">
                            {count} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Activity</CardTitle>
              <CardDescription className="text-slate-400">Recently verified activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentlyVerified.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{activity.title}</h4>
                      <p className="text-sm text-slate-400">Student ID: {activity.studentId}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        className={
                          activity.status === "approved"
                            ? "border-green-600 text-green-400 bg-green-900/20"
                            : "border-red-600 text-red-400 bg-red-900/20"
                        }
                      >
                        {activity.status === "approved" ? (
                          <CheckCircle className="mr-1 h-3 w-3" />
                        ) : (
                          <XCircle className="mr-1 h-3 w-3" />
                        )}
                        {activity.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <ActivityDetailModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
      )}
    </div>
  )
}
