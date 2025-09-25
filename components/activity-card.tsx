"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, XCircle, Calendar, MapPin, FileText, Eye, Edit } from "lucide-react"
import type { Activity } from "@/lib/types"
import { format } from "date-fns"

interface ActivityCardProps {
  activity: Activity
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const getStatusIcon = () => {
    switch (activity.status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-400" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-400" />
    }
  }

  const getStatusColor = () => {
    switch (activity.status) {
      case "approved":
        return "border-green-600 text-green-400 bg-green-900/20"
      case "pending":
        return "border-yellow-600 text-yellow-400 bg-yellow-900/20"
      case "rejected":
        return "border-red-600 text-red-400 bg-red-900/20"
    }
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg text-white mb-2">{activity.title}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {format(new Date(activity.date), "MMM dd, yyyy")}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {activity.organizer}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${getStatusColor()} capitalize`}>
              {getStatusIcon()}
              <span className="ml-1">{activity.status}</span>
            </Badge>
            {activity.status === "approved" && (
              <Badge variant="outline" className="border-blue-600 text-blue-400">
                {activity.points} pts
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{activity.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-slate-700 text-slate-300 capitalize">
              {activity.category}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <FileText className="h-3 w-3" />
              {activity.evidence.length} file{activity.evidence.length !== 1 ? "s" : ""}
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
            {activity.status === "pending" && (
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
            )}
          </div>
        </div>

        {activity.comments && activity.status === "approved" && (
          <div className="mt-4 p-3 bg-green-900/20 border border-green-800 rounded-lg">
            <p className="text-sm text-green-300">
              <strong>Faculty Comment:</strong> {activity.comments}
            </p>
          </div>
        )}

        {activity.status === "rejected" && activity.comments && (
          <div className="mt-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
            <p className="text-sm text-red-300">
              <strong>Rejection Reason:</strong> {activity.comments}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
