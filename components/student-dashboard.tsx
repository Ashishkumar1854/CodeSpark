"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trophy, Clock, CheckCircle, FileText, TrendingUp, Target, Calendar, Sparkles } from "lucide-react"
import { mockActivities } from "@/lib/mock-data"
import type { Activity } from "@/lib/types"
import { ActivitySubmissionForm } from "./activity-submission-form"
import { ActivityCard } from "./activity-card"
import { PortfolioView } from "./portfolio-view"
import { AIInsightsPanel } from "./ai-insights-panel"
import { SmartActivityForm } from "./smart-activity-form"

export function StudentDashboard() {
  const [showSubmissionForm, setShowSubmissionForm] = useState(false)
  const [showSmartForm, setShowSmartForm] = useState(false)
  const [activities] = useState<Activity[]>(mockActivities)

  // Calculate statistics
  const totalActivities = activities.length
  const approvedActivities = activities.filter((a) => a.status === "approved").length
  const pendingActivities = activities.filter((a) => a.status === "pending").length
  const totalPoints = activities.filter((a) => a.status === "approved").reduce((sum, a) => sum + a.points, 0)

  const categoryStats = activities.reduce(
    (acc, activity) => {
      if (activity.status === "approved") {
        acc[activity.category] = (acc[activity.category] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>,
  )

  const completionPercentage = Math.round((approvedActivities / Math.max(totalActivities, 1)) * 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Student Dashboard</h1>
          <p className="text-slate-400 mt-1">Track your activities and build your portfolio</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowSubmissionForm(true)}
            variant="outline"
            className="border-slate-600 bg-transparent"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Activity
          </Button>
          <Button onClick={() => setShowSmartForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Sparkles className="mr-2 h-4 w-4" />
            Smart Submit
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Total Activities</CardTitle>
            <FileText className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalActivities}</div>
            <p className="text-xs text-slate-400">
              {approvedActivities} approved, {pendingActivities} pending
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Total Points</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalPoints}</div>
            <p className="text-xs text-slate-400">From verified activities</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{completionPercentage}%</div>
            <Progress value={completionPercentage} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Activity Categories</CardTitle>
            <CardDescription className="text-slate-400">Your progress across different activity types</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {["technical", "sports", "cultural", "community", "academic", "leadership"].map((category) => (
                <div key={category} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-slate-700 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-400">{categoryStats[category] || 0}</span>
                  </div>
                  <p className="text-sm text-slate-300 capitalize">{category}</p>
                  <p className="text-xs text-slate-500">activities</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">3</div>
            <p className="text-xs text-slate-400">Activities submitted</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Panel */}
      <AIInsightsPanel />

      {/* Main Content Tabs */}
      <Tabs defaultValue="activities" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="activities" className="data-[state=active]:bg-slate-700">
            My Activities
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="data-[state=active]:bg-slate-700">
            Portfolio
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="data-[state=active]:bg-slate-700">
            Recommendations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">Recent Activities</h2>
            <div className="flex gap-2">
              <Badge variant="outline" className="border-green-600 text-green-400">
                <CheckCircle className="mr-1 h-3 w-3" />
                {approvedActivities} Approved
              </Badge>
              <Badge variant="outline" className="border-yellow-600 text-yellow-400">
                <Clock className="mr-1 h-3 w-3" />
                {pendingActivities} Pending
              </Badge>
            </div>
          </div>

          <div className="grid gap-4">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>

          {activities.length === 0 && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-300 mb-2">No activities yet</h3>
                <p className="text-slate-500 text-center mb-4">
                  Start building your portfolio by adding your first activity
                </p>
                <Button onClick={() => setShowSubmissionForm(true)} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Activity
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="portfolio">
          <PortfolioView activities={activities.filter((a) => a.status === "approved")} />
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-blue-400" />
                Recommended Activities
              </CardTitle>
              <CardDescription className="text-slate-400">Based on your profile and career goals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-900/20 border border-blue-800 rounded-lg">
                <h4 className="font-medium text-blue-300 mb-2">Technical Skills Gap</h4>
                <p className="text-sm text-slate-300 mb-3">
                  Consider participating in coding competitions or hackathons to strengthen your technical portfolio.
                </p>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-blue-800 text-blue-200">
                    Hackathons
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-800 text-blue-200">
                    Coding Contests
                  </Badge>
                </div>
              </div>

              <div className="p-4 bg-green-900/20 border border-green-800 rounded-lg">
                <h4 className="font-medium text-green-300 mb-2">Leadership Opportunity</h4>
                <p className="text-sm text-slate-300 mb-3">
                  You haven't recorded any leadership activities. Consider organizing events or leading projects.
                </p>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-green-800 text-green-200">
                    Event Organization
                  </Badge>
                  <Badge variant="secondary" className="bg-green-800 text-green-200">
                    Team Leadership
                  </Badge>
                </div>
              </div>

              <div className="p-4 bg-purple-900/20 border border-purple-800 rounded-lg">
                <h4 className="font-medium text-purple-300 mb-2">Research Experience</h4>
                <p className="text-sm text-slate-300 mb-3">
                  Academic research projects can significantly boost your profile for higher studies.
                </p>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-purple-800 text-purple-200">
                    Research Papers
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-800 text-purple-200">
                    Conference Presentations
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Activity Submission Modals */}
      {showSubmissionForm && <ActivitySubmissionForm onClose={() => setShowSubmissionForm(false)} />}
      {showSmartForm && <SmartActivityForm onClose={() => setShowSmartForm(false)} />}
    </div>
  )
}
