"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, Clock, Calendar, MapPin, FileText, Eye, User, MessageSquare } from "lucide-react"
import type { Activity } from "@/lib/types"
import { format } from "date-fns"

interface VerificationCardProps {
  activity: Activity
  onViewDetails: () => void
  showStudent?: boolean
}

export function VerificationCard({ activity, onViewDetails, showStudent = false }: VerificationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [comment, setComment] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleApprove = async () => {
    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false)
      console.log("Activity approved:", activity.id)
    }, 1000)
  }

  const handleReject = async () => {
    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false)
      console.log("Activity rejected:", activity.id)
    }, 1000)
  }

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
              {showStudent && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Student ID: {activity.studentId}
                </div>
              )}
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
            <Badge variant="outline" className="border-blue-600 text-blue-400">
              {activity.points} pts
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{activity.description}</p>

        <div className="flex items-center justify-between mb-4">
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
            <Button variant="ghost" size="sm" onClick={onViewDetails} className="text-slate-400 hover:text-white">
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            {activity.status === "pending" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-slate-400 hover:text-white"
              >
                <MessageSquare className="h-4 w-4 mr-1" />
                Review
              </Button>
            )}
          </div>
        </div>

        {/* Expanded Review Section */}
        {isExpanded && activity.status === "pending" && (
          <div className="border-t border-slate-700 pt-4 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-200 mb-2 block">Comments (optional)</label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add comments about this activity..."
                className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleApprove}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700 flex-1"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve
              </Button>
              <Button onClick={handleReject} disabled={isProcessing} variant="destructive" className="flex-1">
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
            </div>
          </div>
        )}

        {/* Existing Comments */}
        {activity.comments && activity.status !== "pending" && (
          <div
            className={`mt-4 p-3 rounded-lg ${
              activity.status === "approved"
                ? "bg-green-900/20 border border-green-800"
                : "bg-red-900/20 border border-red-800"
            }`}
          >
            <p className={`text-sm ${activity.status === "approved" ? "text-green-300" : "text-red-300"}`}>
              <strong>Faculty Comment:</strong> {activity.comments}
            </p>
            {activity.verificationDate && (
              <p className="text-xs text-slate-500 mt-1">
                Verified on {format(new Date(activity.verificationDate), "MMM dd, yyyy")}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
