"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, Calendar, MapPin, User, FileText, Download, Eye, Tag } from "lucide-react"
import type { Activity } from "@/lib/types"
import { format } from "date-fns"
import { useState } from "react"

interface ActivityDetailModalProps {
  activity: Activity
  onClose: () => void
}

export function ActivityDetailModal({ activity, onClose }: ActivityDetailModalProps) {
  const [comment, setComment] = useState(activity.comments || "")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleApprove = async () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      onClose()
    }, 1000)
  }

  const handleReject = async () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      onClose()
    }, 1000)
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
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle className="text-xl text-white mb-2">{activity.title}</DialogTitle>
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Student ID: {activity.studentId}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(activity.date), "MMMM dd, yyyy")}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {activity.organizer}
                </div>
              </div>
            </div>
            <Badge className={`${getStatusColor()} capitalize`}>{activity.status}</Badge>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card className="bg-slate-700/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white text-lg">Activity Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">{activity.description}</p>
              </CardContent>
            </Card>

            {/* Evidence Files */}
            <Card className="bg-slate-700/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Evidence Files ({activity.evidence.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activity.evidence.map((evidence) => (
                    <div key={evidence.id} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{evidence.fileName}</p>
                          <p className="text-xs text-slate-400">
                            Uploaded {format(new Date(evidence.uploadedAt), "MMM dd, yyyy")}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Extracted Data */}
                {activity.evidence.some((e) => e.extractedData) && (
                  <div className="mt-4 p-4 bg-blue-900/20 border border-blue-800 rounded-lg">
                    <h4 className="text-blue-300 font-medium mb-2">AI Extracted Information</h4>
                    {activity.evidence.map(
                      (evidence) =>
                        evidence.extractedData && (
                          <div key={evidence.id} className="text-sm space-y-1">
                            <p>
                              <span className="text-slate-400">Title:</span>{" "}
                              <span className="text-white">{evidence.extractedData.title}</span>
                            </p>
                            <p>
                              <span className="text-slate-400">Date:</span>{" "}
                              <span className="text-white">{evidence.extractedData.date}</span>
                            </p>
                            <p>
                              <span className="text-slate-400">Organizer:</span>{" "}
                              <span className="text-white">{evidence.extractedData.organizer}</span>
                            </p>
                          </div>
                        ),
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Review Section */}
            {activity.status === "pending" && (
              <Card className="bg-slate-700/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Faculty Review</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-200 mb-2 block">Comments</label>
                    <Textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add your review comments..."
                      className="bg-slate-800 border-slate-600 text-white min-h-[100px]"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={handleApprove}
                      disabled={isProcessing}
                      className="bg-green-600 hover:bg-green-700 flex-1"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Approve Activity
                    </Button>
                    <Button onClick={handleReject} disabled={isProcessing} variant="destructive" className="flex-1">
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject Activity
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Activity Info */}
            <Card className="bg-slate-700/50 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white text-lg">Activity Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wide">Category</label>
                  <Badge variant="secondary" className="bg-slate-600 text-slate-200 capitalize mt-1">
                    {activity.category}
                  </Badge>
                </div>

                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wide">Points</label>
                  <p className="text-white font-semibold">{activity.points}</p>
                </div>

                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wide">Submitted</label>
                  <p className="text-white">{format(new Date(activity.createdAt), "MMM dd, yyyy")}</p>
                </div>

                {activity.tags.length > 0 && (
                  <div>
                    <label className="text-xs text-slate-400 uppercase tracking-wide mb-2 block">Tags</label>
                    <div className="flex flex-wrap gap-1">
                      {activity.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-slate-600 text-slate-300">
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Verification History */}
            {activity.status !== "pending" && (
              <Card className="bg-slate-700/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Verification History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          activity.status === "approved" ? "bg-green-400" : "bg-red-400"
                        }`}
                      />
                      <div>
                        <p className="text-white font-medium">
                          {activity.status === "approved" ? "Approved" : "Rejected"}
                        </p>
                        <p className="text-xs text-slate-400">
                          {activity.verificationDate && format(new Date(activity.verificationDate), "MMM dd, yyyy")}
                        </p>
                        {activity.comments && <p className="text-sm text-slate-300 mt-1">{activity.comments}</p>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
