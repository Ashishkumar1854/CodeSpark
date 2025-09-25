"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Target,
  Zap,
  RefreshCw,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { generateAnalyticsInsights, generateRecommendations } from "@/lib/ai-services"
import type { AnalyticsInsight, RecommendationResult } from "@/lib/ai-services"

export function AIInsightsPanel() {
  const [insights, setInsights] = useState<AnalyticsInsight[]>([])
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  useEffect(() => {
    loadInsights()
  }, [])

  const loadInsights = async () => {
    setIsLoading(true)
    try {
      const [insightsData, recommendationsData] = await Promise.all([
        generateAnalyticsInsights({}),
        generateRecommendations({}),
      ])
      setInsights(insightsData)
      setRecommendations(recommendationsData)
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Failed to load AI insights:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "trend":
        return <TrendingUp className="h-4 w-4 text-blue-400" />
      case "anomaly":
        return <AlertTriangle className="h-4 w-4 text-red-400" />
      case "prediction":
        return <Eye className="h-4 w-4 text-purple-400" />
      case "recommendation":
        return <Lightbulb className="h-4 w-4 text-yellow-400" />
      default:
        return <Brain className="h-4 w-4 text-slate-400" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "border-red-600 text-red-400 bg-red-900/20"
      case "medium":
        return "border-yellow-600 text-yellow-400 bg-yellow-900/20"
      case "low":
        return "border-green-600 text-green-400 bg-green-900/20"
      default:
        return "border-slate-600 text-slate-400 bg-slate-900/20"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-600 text-red-400 bg-red-900/20"
      case "medium":
        return "border-yellow-600 text-yellow-400 bg-yellow-900/20"
      case "low":
        return "border-blue-600 text-blue-400 bg-blue-900/20"
      default:
        return "border-slate-600 text-slate-400 bg-slate-900/20"
    }
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-400" />
            <div>
              <CardTitle className="text-white">AI Insights</CardTitle>
              <CardDescription className="text-slate-400">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </CardDescription>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={loadInsights}
            disabled={isLoading}
            className="border-slate-600 bg-transparent"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="insights" className="space-y-4">
          <TabsList className="bg-slate-700 border-slate-600">
            <TabsTrigger value="insights" className="data-[state=active]:bg-slate-600">
              <TrendingUp className="mr-2 h-4 w-4" />
              Insights ({insights.length})
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-slate-600">
              <Target className="mr-2 h-4 w-4" />
              Recommendations ({recommendations.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="space-y-4">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 bg-slate-700/50 rounded-lg animate-pulse">
                    <div className="h-4 bg-slate-600 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-600 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {insights.map((insight) => (
                  <div key={insight.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getInsightIcon(insight.type)}
                        <h4 className="text-white font-medium">{insight.title}</h4>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getImpactColor(insight.impact)} variant="outline">
                          {insight.impact} impact
                        </Badge>
                        {insight.actionable && (
                          <Badge className="border-blue-600 text-blue-400 bg-blue-900/20" variant="outline">
                            <Zap className="mr-1 h-3 w-3" />
                            Actionable
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-3">{insight.description}</p>
                    {insight.actionable && (
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Take Action
                        </Button>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                          <XCircle className="mr-1 h-3 w-3" />
                          Dismiss
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-4">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 bg-slate-700/50 rounded-lg animate-pulse">
                    <div className="h-4 bg-slate-600 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-600 rounded w-1/2 mb-2"></div>
                    <div className="h-2 bg-slate-600 rounded w-full"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-white font-medium">{rec.title}</h4>
                        <p className="text-xs text-slate-400 capitalize">
                          {rec.type} • {rec.category}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getPriorityColor(rec.priority)} variant="outline">
                          {rec.priority} priority
                        </Badge>
                        <Badge variant="outline" className="border-green-600 text-green-400">
                          {rec.estimatedPoints} pts
                        </Badge>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-2">{rec.description}</p>
                    <p className="text-slate-400 text-xs mb-3">
                      <strong>Why:</strong> {rec.reason}
                    </p>
                    {rec.deadline && (
                      <p className="text-yellow-400 text-xs mb-3">
                        <strong>Deadline:</strong> {rec.deadline}
                      </p>
                    )}
                    {rec.resources && rec.resources.length > 0 && (
                      <div className="mb-3">
                        <p className="text-slate-400 text-xs mb-1">Resources:</p>
                        <div className="flex flex-wrap gap-1">
                          {rec.resources.map((resource, index) => (
                            <Badge key={index} variant="secondary" className="text-xs bg-slate-600">
                              {resource}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Target className="mr-1 h-3 w-3" />
                        Apply Recommendation
                      </Button>
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                        Learn More
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
