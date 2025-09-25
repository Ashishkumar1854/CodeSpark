"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Share2, Trophy, Calendar, MapPin } from "lucide-react"
import type { Activity } from "@/lib/types"
import { format } from "date-fns"

interface PortfolioViewProps {
  activities: Activity[]
}

export function PortfolioView({ activities }: PortfolioViewProps) {
  const totalPoints = activities.reduce((sum, activity) => sum + activity.points, 0)

  const categoryGroups = activities.reduce(
    (acc, activity) => {
      if (!acc[activity.category]) {
        acc[activity.category] = []
      }
      acc[activity.category].push(activity)
      return acc
    },
    {} as Record<string, Activity[]>,
  )

  const handleDownloadPDF = () => {
    // Simulate PDF generation
    console.log("Generating portfolio PDF...")
  }

  const handleShare = () => {
    // Simulate sharing functionality
    navigator.clipboard.writeText(window.location.origin + "/portfolio/john-doe")
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Header */}
      <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-slate-700">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl text-white mb-2">John Doe's Portfolio</CardTitle>
              <p className="text-slate-300">Computer Science Engineering • Class of 2025</p>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" />
                  <span className="text-white font-semibold">{totalPoints} Points</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-400" />
                  <span className="text-slate-300">{activities.length} Activities</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleShare} className="border-slate-600 bg-transparent">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button onClick={handleDownloadPDF} className="bg-blue-600 hover:bg-blue-700">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Activities by Category */}
      {Object.entries(categoryGroups).map(([category, categoryActivities]) => (
        <Card key={category} className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white capitalize flex items-center gap-2">
                {category} Activities
                <Badge variant="secondary" className="bg-slate-700">
                  {categoryActivities.length}
                </Badge>
              </CardTitle>
              <div className="text-sm text-slate-400">
                {categoryActivities.reduce((sum, a) => sum + a.points, 0)} points
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryActivities.map((activity) => (
                <div key={activity.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-white">{activity.title}</h4>
                    <Badge variant="outline" className="border-blue-600 text-blue-400">
                      {activity.points} pts
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-300 mb-2">{activity.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(activity.date), "MMM yyyy")}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {activity.organizer}
                    </div>
                  </div>
                  {activity.tags.length > 0 && (
                    <div className="flex gap-1 mt-2">
                      {activity.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs bg-slate-700">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {activities.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Trophy className="h-12 w-12 text-slate-600 mb-4" />
            <h3 className="text-lg font-medium text-slate-300 mb-2">No approved activities yet</h3>
            <p className="text-slate-500 text-center">
              Your approved activities will appear here to build your portfolio
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
