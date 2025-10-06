"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface FormData {
  name: string
  email: string
  message: string
  timestamp: string
}

export default function HomePage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    timestamp: "",
  })
  const [submissions, setSubmissions] = useState<FormData[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedSubmissions = localStorage.getItem("formSubmissions")
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions))
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const submissionData = {
      ...formData,
      timestamp: new Date().toISOString(),
    }

    try {
      // Make POST request to API route for logging
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      })

      if (response.ok) {
        // Store in localStorage
        const updatedSubmissions = [...submissions, submissionData]
        setSubmissions(updatedSubmissions)
        localStorage.setItem("formSubmissions", JSON.stringify(updatedSubmissions))

        // Reset form
        setFormData({
          name: "",
          email: "",
          message: "",
          timestamp: "",
        })

        console.log("Form submitted successfully!")
      } else {
        console.error("Failed to submit form")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const loadSubmissions = async () => {
    try {
      // Make GET request to API route for logging
      const response = await fetch("/api/submissions")
      const data = await response.json()
      console.log("Loaded submissions:", data)
    } catch (error) {
      console.error("Error loading submissions:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Simple Form with Local Storage</h1>
          <p className="text-muted-foreground">Submit your information and see it stored locally</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Form</CardTitle>
              <CardDescription>Fill out the form below to submit your information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your message"
                    rows={4}
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Submitting..." : "Submit Form"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Submissions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Stored Submissions</CardTitle>
              <CardDescription>Data stored in your browser's local storage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={loadSubmissions} variant="outline" className="w-full bg-transparent">
                  Load Submissions (Check Console)
                </Button>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {submissions.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No submissions yet</p>
                  ) : (
                    submissions.map((submission, index) => (
                      <div key={index} className="p-3 border rounded-lg bg-muted/50">
                        <div className="text-sm space-y-1">
                          <p>
                            <strong>Name:</strong> {submission.name}
                          </p>
                          <p>
                            <strong>Email:</strong> {submission.email}
                          </p>
                          <p>
                            <strong>Message:</strong> {submission.message}
                          </p>
                          <p className="text-muted-foreground">
                            <strong>Submitted:</strong> {new Date(submission.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
