"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Brain, Sparkles, CheckCircle, AlertTriangle, Loader2, Wand2, Target, Tag } from "lucide-react"
import { processDocumentOCR, categorizeActivity, detectSimilarActivities } from "@/lib/ai-services"
import type { OCRResult } from "@/lib/ai-services"

interface SmartActivityFormProps {
  onClose: () => void
}

export function SmartActivityForm({ onClose }: SmartActivityFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    organizer: "",
    tags: [] as string[],
  })
  const [files, setFiles] = useState<File[]>([])
  const [ocrResults, setOcrResults] = useState<OCRResult[]>([])
  const [isProcessingOCR, setIsProcessingOCR] = useState(false)
  const [isCategorizingAI, setIsCategorizingAI] = useState(false)
  const [isCheckingPlagiarism, setIsCheckingPlagiarism] = useState(false)
  const [aiSuggestions, setAiSuggestions] = useState<any>(null)
  const [plagiarismResults, setPlagiarismResults] = useState<any>(null)
  const [processingStep, setProcessingStep] = useState("")

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(event.target.files || [])
    setFiles((prev) => [...prev, ...uploadedFiles])

    // Process each file with OCR
    for (const file of uploadedFiles) {
      if (file.type.includes("pdf") || file.type.includes("image")) {
        setIsProcessingOCR(true)
        setProcessingStep("Extracting text from document...")

        try {
          const ocrResult = await processDocumentOCR(file)
          setOcrResults((prev) => [...prev, ocrResult])

          // Auto-apply high-confidence results
          if (ocrResult.confidence > 0.9) {
            setFormData((prev) => ({
              ...prev,
              title: ocrResult.detectedFields.title || prev.title,
              date: ocrResult.detectedFields.date || prev.date,
              organizer: ocrResult.detectedFields.organizer || prev.organizer,
              category: ocrResult.suggestions.category || prev.category,
              tags: [...new Set([...prev.tags, ...(ocrResult.suggestions.tags || [])])],
            }))
          }
        } catch (error) {
          console.error("OCR processing failed:", error)
        } finally {
          setIsProcessingOCR(false)
          setProcessingStep("")
        }
      }
    }
  }

  const handleSmartCategorization = async () => {
    if (!formData.description) return

    setIsCategorizingAI(true)
    setProcessingStep("Analyzing activity description...")

    try {
      const result = await categorizeActivity(formData.description)
      setAiSuggestions(result)

      // Auto-apply if high confidence
      if (result.confidence > 0.8) {
        setFormData((prev) => ({
          ...prev,
          category: result.category,
          tags: [...new Set([...prev.tags, ...result.suggestedTags])],
        }))
      }
    } catch (error) {
      console.error("Categorization failed:", error)
    } finally {
      setIsCategorizingAI(false)
      setProcessingStep("")
    }
  }

  const handlePlagiarismCheck = async () => {
    if (!formData.description) return

    setIsCheckingPlagiarism(true)
    setProcessingStep("Checking for similar activities...")

    try {
      const result = await detectSimilarActivities(formData.description)
      setPlagiarismResults(result)
    } catch (error) {
      console.error("Plagiarism check failed:", error)
    } finally {
      setIsCheckingPlagiarism(false)
      setProcessingStep("")
    }
  }

  const applyOCRSuggestions = (ocrResult: OCRResult) => {
    setFormData((prev) => ({
      ...prev,
      title: ocrResult.detectedFields.title || prev.title,
      date: ocrResult.detectedFields.date || prev.date,
      organizer: ocrResult.detectedFields.organizer || prev.organizer,
      category: ocrResult.suggestions.category || prev.category,
      tags: [...new Set([...prev.tags, ...(ocrResult.suggestions.tags || [])])],
    }))
  }

  const applyAISuggestions = () => {
    if (aiSuggestions) {
      setFormData((prev) => ({
        ...prev,
        category: aiSuggestions.category,
        tags: [...new Set([...prev.tags, ...aiSuggestions.suggestedTags])],
      }))
      setAiSuggestions(null)
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-400" />
            Smart Activity Submission
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Upload with AI Processing */}
            <Card className="bg-slate-700/50 border-slate-600">
              <CardContent className="p-4">
                <Label className="text-slate-200 mb-3 block">Upload Evidence (AI-Powered)</Label>
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="smart-file-upload"
                  />
                  <label htmlFor="smart-file-upload" className="cursor-pointer">
                    <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-300">Upload certificates for AI analysis</p>
                    <p className="text-xs text-slate-500 mt-1">AI will extract data automatically</p>
                  </label>
                </div>

                {isProcessingOCR && (
                  <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                      <span className="text-blue-300 text-sm font-medium">AI Processing</span>
                    </div>
                    <p className="text-xs text-slate-400">{processingStep}</p>
                    <Progress value={65} className="mt-2" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Form Fields */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-200">Activity Title</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="e.g., National Hackathon 2024"
                  />
                </div>
                <div>
                  <Label className="text-slate-200">Date</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div>
                <Label className="text-slate-200">Organizer</Label>
                <Input
                  value={formData.organizer}
                  onChange={(e) => setFormData((prev) => ({ ...prev, organizer: e.target.value }))}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="e.g., TechCorp India"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-slate-200">Description</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleSmartCategorization}
                    disabled={isCategorizingAI || !formData.description}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    <Wand2 className="h-4 w-4 mr-1" />
                    AI Categorize
                  </Button>
                </div>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  placeholder="Describe your activity in detail..."
                />
              </div>

              {/* Tags */}
              {formData.tags.length > 0 && (
                <div>
                  <Label className="text-slate-200 mb-2 block">Tags</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-slate-600 text-slate-200">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* AI Actions */}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handlePlagiarismCheck}
                disabled={isCheckingPlagiarism || !formData.description}
                className="border-slate-600 bg-transparent"
              >
                <Target className="h-4 w-4 mr-2" />
                Check Similarity
              </Button>
            </div>
          </div>

          {/* AI Insights Sidebar */}
          <div className="space-y-4">
            {/* OCR Results */}
            {ocrResults.map((result, index) => (
              <Card key={index} className="bg-blue-900/20 border-blue-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-400" />
                      <span className="text-blue-300 font-medium text-sm">AI Extracted</span>
                    </div>
                    <Badge variant="outline" className="border-blue-600 text-blue-400">
                      {Math.round(result.confidence * 100)}% confident
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-slate-400">Title:</span>{" "}
                      <span className="text-white">{result.detectedFields.title}</span>
                    </p>
                    <p>
                      <span className="text-slate-400">Date:</span>{" "}
                      <span className="text-white">{result.detectedFields.date}</span>
                    </p>
                    <p>
                      <span className="text-slate-400">Organizer:</span>{" "}
                      <span className="text-white">{result.detectedFields.organizer}</span>
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => applyOCRSuggestions(result)}
                    className="w-full mt-3 bg-blue-600 hover:bg-blue-700"
                  >
                    Apply Suggestions
                  </Button>
                </CardContent>
              </Card>
            ))}

            {/* AI Categorization */}
            {aiSuggestions && (
              <Card className="bg-green-900/20 border-green-800">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="h-4 w-4 text-green-400" />
                    <span className="text-green-300 font-medium text-sm">AI Category Suggestion</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-slate-400">Category:</span>{" "}
                      <span className="text-white capitalize">{aiSuggestions.category}</span>
                    </p>
                    <p>
                      <span className="text-slate-400">Confidence:</span>{" "}
                      <span className="text-white">{Math.round(aiSuggestions.confidence * 100)}%</span>
                    </p>
                    <div>
                      <span className="text-slate-400">Tags:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {aiSuggestions.suggestedTags.map((tag: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-slate-600">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={applyAISuggestions}
                    className="w-full mt-3 bg-green-600 hover:bg-green-700"
                  >
                    Apply Category
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Plagiarism Results */}
            {plagiarismResults && (
              <Card
                className={
                  plagiarismResults.hasSimilar ? "bg-red-900/20 border-red-800" : "bg-green-900/20 border-green-800"
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {plagiarismResults.hasSimilar ? (
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    )}
                    <span
                      className={`font-medium text-sm ${
                        plagiarismResults.hasSimilar ? "text-red-300" : "text-green-300"
                      }`}
                    >
                      Similarity Check
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">
                    {plagiarismResults.hasSimilar
                      ? `Found ${plagiarismResults.matchedActivities.length} similar activities`
                      : "No similar activities found"}
                  </p>
                  {plagiarismResults.hasSimilar && (
                    <Alert className="mt-3 bg-red-900/20 border-red-800">
                      <AlertDescription className="text-red-200 text-xs">
                        Please ensure your activity description is unique and original.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Processing Status */}
            {(isProcessingOCR || isCategorizingAI || isCheckingPlagiarism) && (
              <Card className="bg-slate-700/50 border-slate-600">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                    <span className="text-blue-300 font-medium text-sm">AI Processing</span>
                  </div>
                  <p className="text-xs text-slate-400">{processingStep}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
          <Button variant="outline" onClick={onClose} className="border-slate-600 bg-transparent">
            Cancel
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Sparkles className="mr-2 h-4 w-4" />
            Submit Activity
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
