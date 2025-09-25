"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Download, FileText, TrendingUp, Award, Users, Calendar } from "lucide-react"

export function InstitutionalReports() {
  const reports = [
    {
      id: "naac-report",
      title: "NAAC Accreditation Report",
      description: "Comprehensive report for NAAC accreditation requirements",
      lastGenerated: "2024-03-15",
      status: "ready",
      size: "2.4 MB",
    },
    {
      id: "nirf-report",
      title: "NIRF Ranking Report",
      description: "Student activity data formatted for NIRF submission",
      lastGenerated: "2024-03-10",
      status: "ready",
      size: "1.8 MB",
    },
    {
      id: "aicte-report",
      title: "AICTE Compliance Report",
      description: "Activity participation metrics for AICTE requirements",
      lastGenerated: "2024-03-08",
      status: "generating",
      size: "Processing...",
    },
    {
      id: "annual-report",
      title: "Annual Activity Report",
      description: "Year-end summary of all student activities and achievements",
      lastGenerated: "2024-02-28",
      status: "ready",
      size: "5.2 MB",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ready":
        return <Badge className="bg-green-900/20 text-green-400 border-green-600">Ready</Badge>
      case "generating":
        return <Badge className="bg-yellow-900/20 text-yellow-400 border-yellow-600">Generating</Badge>
      case "error":
        return <Badge className="bg-red-900/20 text-red-400 border-red-600">Error</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Institutional Reports</h2>
        <p className="text-slate-400">Generate reports for accreditation and compliance</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 text-center">
            <Award className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">A+</div>
            <p className="text-sm text-slate-400">NAAC Grade</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">42</div>
            <p className="text-sm text-slate-400">NIRF Rank</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">95%</div>
            <p className="text-sm text-slate-400">Participation</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 text-center">
            <Calendar className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">3,420</div>
            <p className="text-sm text-slate-400">Total Activities</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Generate New Report</CardTitle>
          <CardDescription className="text-slate-400">Create custom reports for specific requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 h-20 flex-col">
              <Award className="h-6 w-6 mb-2" />
              NAAC Report
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 h-20 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              NIRF Report
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Custom Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Available Reports</CardTitle>
          <CardDescription className="text-slate-400">Download or regenerate existing reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{report.title}</h4>
                    <p className="text-sm text-slate-400">{report.description}</p>
                    <p className="text-xs text-slate-500">Last generated: {report.lastGenerated}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    {getStatusBadge(report.status)}
                    <p className="text-xs text-slate-400 mt-1">{report.size}</p>
                  </div>
                  <div className="flex gap-2">
                    {report.status === "generating" ? (
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="w-20" />
                        <span className="text-xs text-slate-400">65%</span>
                      </div>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" className="border-slate-600 bg-transparent">
                          Regenerate
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">NAAC Criteria Compliance</CardTitle>
            <CardDescription className="text-slate-400">Progress towards NAAC requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { criteria: "Student Support & Progression", score: 92 },
              { criteria: "Teaching-Learning & Evaluation", score: 88 },
              { criteria: "Research & Innovation", score: 85 },
              { criteria: "Infrastructure & Learning Resources", score: 90 },
              { criteria: "Student Support & Progression", score: 94 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{item.criteria}</span>
                  <span className="text-slate-400">{item.score}%</span>
                </div>
                <Progress value={item.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">NIRF Parameters</CardTitle>
            <CardDescription className="text-slate-400">Key metrics for NIRF ranking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { parameter: "Teaching, Learning & Resources", score: 87 },
              { parameter: "Research & Professional Practice", score: 82 },
              { parameter: "Graduation Outcomes", score: 91 },
              { parameter: "Outreach & Inclusivity", score: 89 },
              { parameter: "Perception", score: 85 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{item.parameter}</span>
                  <span className="text-slate-400">{item.score}%</span>
                </div>
                <Progress value={item.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
