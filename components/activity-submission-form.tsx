"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, X, FileText, ImageIcon, Loader2, Sparkles } from "lucide-react"

interface ActivitySubmissionFormProps {
  onClose: () => void
}

export function ActivitySubmissionForm({ onClose }: ActivitySubmissionFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    organizer: "",
    tags: [] as string[],
  })
  const [files, setFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [aiProcessing, setAiProcessing] = useState(false)
  const [extractedData, setExtractedData] = useState<any>(null)

  const categories = [
    { value: "technical", label: "Technical" },
    { value: "sports", label: "Sports" },
    { value: "cultural", label: "Cultural" },
    { value: "community", label: "Community Service" },
    { value: "academic", label: "Academic" },
    { value: "leadership", label: "Leadership" },
  ]

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(event.target.files || [])
    setFiles((prev) => [...prev, ...uploadedFiles])

    // Simulate AI OCR processing
    if (uploadedFiles.some((file) => file.type.includes("pdf") || file.type.includes("image"))) {
      setAiProcessing(true)

      // Simulate AI processing delay
      setTimeout(() => {
        setExtractedData({
          title: "National Hackathon 2024",
          date: "2024-03-15",
          organizer: "TechCorp India",
          category: "technical",
          tags: ["hackathon", "AI", "coding"],
        })
        setAiProcessing(false)
      }, 2000)
    }
  }

  const applyExtractedData = () => {
    if (extractedData) {
      setFormData((prev) => ({
        ...prev,
        title: extractedData.title || prev.title,
        date: extractedData.date || prev.date,
        organizer: extractedData.organizer || prev.organizer,
        category: extractedData.category || prev.category,
        tags: extractedData.tags || prev.tags,
      }))
      setExtractedData(null)
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      onClose()
    }, 1500)
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white">Submit New Activity</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* AI Extracted Data Card */}
          {extractedData && (
            <Card className="bg-blue-900/20 border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-400" />
                    <span className="text-sm font-medium text-blue-300">AI Extracted Data</span>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    onClick={applyExtractedData}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Apply Data
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-slate-400">Title:</span>{" "}
                    <span className="text-white">{extractedData.title}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Date:</span>{" "}
                    <span className="text-white">{extractedData.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Organizer:</span>{" "}
                    <span className="text-white">{extractedData.organizer}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Category:</span>{" "}
                    <span className="text-white capitalize">{extractedData.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* File Upload */}
          <div className="space-y-3">
            <Label className="text-slate-200">Evidence Files</Label>
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-300">Click to upload certificates, photos, or documents</p>
                <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG, DOC up to 10MB each</p>
              </label>
            </div>

            {aiProcessing && (
              <div className="flex items-center gap-2 text-blue-400">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">AI is extracting data from your files...</span>
              </div>
            )}

            {files.length > 0 && (
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-slate-700 rounded">
                    <div className="flex items-center gap-2">
                      {file.type.includes("image") ? (
                        <ImageIcon className="h-4 w-4 text-blue-400" />
                      ) : (
                        <FileText className="h-4 w-4 text-blue-400" />
                      )}
                      <span className="text-sm text-slate-300">{file.name}</span>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeFile(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-200">
                Activity Title
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="e.g., National Hackathon 2024"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-200">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value} className="text-white">
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-200">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizer" className="text-slate-200">
                Organizer
              </Label>
              <Input
                id="organizer"
                value={formData.organizer}
                onChange={(e) => setFormData((prev) => ({ ...prev, organizer: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="e.g., TechCorp India"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-200">
              Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
              placeholder="Describe your activity, achievements, and learning outcomes..."
              required
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Activity"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
