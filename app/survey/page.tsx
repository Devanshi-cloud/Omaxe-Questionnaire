"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { submitQuestionnaire, getResponseByEmail, deleteResponse } from "@/lib/firebase-service"
import { Loader2, CheckCircle2, AlertCircle, Trash2 } from "lucide-react"
import type { QuestionnaireResponse } from "@/lib/types"

export default function SurveyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [checkingEmail, setCheckingEmail] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [existingResponse, setExistingResponse] = useState<QuestionnaireResponse | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    experience: "",
    q1: "",
    q2: "",
    q3: "",
    q4: "",
    q5: "",
    q6: "",
    q7: "",
    q8: "",
    q9: "",
    q10: "",
  })

  const checkEmailExists = async () => {
    if (!formData.email || !formData.email.includes("@")) return

    setCheckingEmail(true)
    const response = await getResponseByEmail(formData.email)
    setExistingResponse(response)
    setCheckingEmail(false)
  }

  const handleDeleteResponse = async () => {
    if (!existingResponse?.id) return

    setLoading(true)
    const result = await deleteResponse(existingResponse.id)
    if (result.success) {
      setExistingResponse(null)
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const response = {
      employeeDetails: {
        name: formData.name,
        email: formData.email,
        department: formData.department,
        designation: formData.designation,
        experience: formData.experience,
      },
      responses: {
        q1: formData.q1,
        q2: formData.q2,
        q3: formData.q3,
        q4: formData.q4,
        q5: formData.q5,
        q6: formData.q6,
        q7: formData.q7,
        q8: formData.q8,
        q9: formData.q9,
        q10: formData.q10,
      },
    }

    const result = await submitQuestionnaire(response)

    if (result.success) {
      setSubmitted(true)
      setTimeout(() => router.push("/"), 3000)
    }

    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-12 pb-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h2>
            <p className="text-slate-600">Your response has been submitted successfully.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (existingResponse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start gap-4 mb-6">
                  <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Response Already Submitted</h2>
                    <p className="text-slate-700 mb-4">
                      You have already submitted a response for the email{" "}
                      <strong>{existingResponse.employeeDetails.email}</strong>.
                    </p>
                    <div className="bg-white rounded-lg p-4 mb-4 border-l-4 border-amber-500">
                      <p className="text-sm font-semibold text-slate-900 mb-1">Note:</p>
                      <p className="text-sm text-slate-700">
                        Each employee can only submit the survey once. If you need to update your responses, please
                        delete your previous submission first.
                      </p>
                    </div>
                    <p className="text-slate-600 text-sm mb-6">
                      Submitted on: {new Date(existingResponse.submittedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 space-y-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Your Response Summary</h3>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-slate-600">Name:</span>
                        <p className="font-medium">{existingResponse.employeeDetails.name}</p>
                      </div>
                      <div>
                        <span className="text-slate-600">Department:</span>
                        <p className="font-medium">{existingResponse.employeeDetails.department}</p>
                      </div>
                      <div>
                        <span className="text-slate-600">Designation:</span>
                        <p className="font-medium">{existingResponse.employeeDetails.designation}</p>
                      </div>
                      <div>
                        <span className="text-slate-600">Experience:</span>
                        <p className="font-medium">{existingResponse.employeeDetails.experience}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-slate-600 mb-2">AI Awareness Level:</p>
                    <p className="font-medium">{existingResponse.responses.q1}</p>
                  </div>
                  <div className="border-t pt-4">
                    <p className="text-sm text-slate-600 mb-2">Training Interest:</p>
                    <p className="font-medium">{existingResponse.responses.q6}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="destructive" onClick={handleDeleteResponse} disabled={loading} className="flex-1">
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete & Submit New Response
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={() => router.push("/")} className="flex-1">
                    Go Back
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Awareness Questionnaire</h1>
            <p className="text-slate-600">Please fill out all fields to complete the survey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Employee Details */}
            <Card>
              <CardHeader>
                <CardTitle>Employee Details</CardTitle>
                <CardDescription>Your basic information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onBlur={checkEmailExists}
                    disabled={checkingEmail}
                  />
                  {checkingEmail && (
                    <p className="text-sm text-slate-600 flex items-center gap-1">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking email...
                    </p>
                  )}
                  <p className="text-xs text-slate-500">
                    Note: Each employee can only submit the survey once with their email address.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="department">Department *</Label>
                    <Input
                      id="department"
                      required
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="designation">Designation *</Label>
                    <Input
                      id="designation"
                      required
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience *</Label>
                  <Input
                    id="experience"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Question 1 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">1. How aware are you of artificial intelligence (AI)?</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  required
                  value={formData.q1}
                  onValueChange={(value) => setFormData({ ...formData, q1: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Very aware" id="q1-1" />
                    <Label htmlFor="q1-1" className="cursor-pointer">
                      Very aware
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat aware" id="q1-2" />
                    <Label htmlFor="q1-2" className="cursor-pointer">
                      Somewhat aware
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not very aware" id="q1-3" />
                    <Label htmlFor="q1-3" className="cursor-pointer">
                      Not very aware
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not aware at all" id="q1-4" />
                    <Label htmlFor="q1-4" className="cursor-pointer">
                      Not aware at all
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Question 2 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  2. How would you rate your understanding of what AI is and how it works?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  required
                  value={formData.q2}
                  onValueChange={(value) => setFormData({ ...formData, q2: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Excellent" id="q2-1" />
                    <Label htmlFor="q2-1" className="cursor-pointer">
                      Excellent
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Good" id="q2-2" />
                    <Label htmlFor="q2-2" className="cursor-pointer">
                      Good
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Fair" id="q2-3" />
                    <Label htmlFor="q2-3" className="cursor-pointer">
                      Fair
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Poor" id="q2-4" />
                    <Label htmlFor="q2-4" className="cursor-pointer">
                      Poor
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Question 3 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">3. Have you used any AI tools or applications in your work?</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  required
                  value={formData.q3}
                  onValueChange={(value) => setFormData({ ...formData, q3: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Yes, frequently" id="q3-1" />
                    <Label htmlFor="q3-1" className="cursor-pointer">
                      Yes, frequently
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Yes, occasionally" id="q3-2" />
                    <Label htmlFor="q3-2" className="cursor-pointer">
                      Yes, occasionally
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No, never" id="q3-3" />
                    <Label htmlFor="q3-3" className="cursor-pointer">
                      No, never
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Question 4 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  4. If yes, which AI tools or applications have you used? (e.g., ChatGPT, Google Assistant, etc.)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="List the AI tools you've used..."
                  value={formData.q4}
                  onChange={(e) => setFormData({ ...formData, q4: e.target.value })}
                  rows={3}
                />
              </CardContent>
            </Card>

            {/* Question 5 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  5. Can you identify any potential applications of AI in your current role or department?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Describe potential AI applications..."
                  required
                  value={formData.q5}
                  onChange={(e) => setFormData({ ...formData, q5: e.target.value })}
                  rows={4}
                />
              </CardContent>
            </Card>

            {/* Question 6 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  6. Would you be interested in receiving training or education on AI and its applications?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  required
                  value={formData.q6}
                  onValueChange={(value) => setFormData({ ...formData, q6: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Yes, very interested" id="q6-1" />
                    <Label htmlFor="q6-1" className="cursor-pointer">
                      Yes, very interested
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat interested" id="q6-2" />
                    <Label htmlFor="q6-2" className="cursor-pointer">
                      Somewhat interested
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not interested" id="q6-3" />
                    <Label htmlFor="q6-3" className="cursor-pointer">
                      Not interested
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Question 7 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  7. What concerns, if any, do you have about AI in the workplace?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Share your concerns..."
                  required
                  value={formData.q7}
                  onChange={(e) => setFormData({ ...formData, q7: e.target.value })}
                  rows={4}
                />
              </CardContent>
            </Card>

            {/* Question 8 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  8. How do you think AI will impact your job in the next 5 years?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  required
                  value={formData.q8}
                  onValueChange={(value) => setFormData({ ...formData, q8: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Very positively" id="q8-1" />
                    <Label htmlFor="q8-1" className="cursor-pointer">
                      Very positively
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat positively" id="q8-2" />
                    <Label htmlFor="q8-2" className="cursor-pointer">
                      Somewhat positively
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Neutral" id="q8-3" />
                    <Label htmlFor="q8-3" className="cursor-pointer">
                      Neutral
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat negatively" id="q8-4" />
                    <Label htmlFor="q8-4" className="cursor-pointer">
                      Somewhat negatively
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Very negatively" id="q8-5" />
                    <Label htmlFor="q8-5" className="cursor-pointer">
                      Very negatively
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Question 9 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  9. What kind of support or resources would you need to effectively use AI in your work?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Describe the support you need..."
                  required
                  value={formData.q9}
                  onChange={(e) => setFormData({ ...formData, q9: e.target.value })}
                  rows={4}
                />
              </CardContent>
            </Card>

            {/* Question 10 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  10. Any additional comments or suggestions regarding AI implementation at Omaxe?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Share your thoughts..."
                  value={formData.q10}
                  onChange={(e) => setFormData({ ...formData, q10: e.target.value })}
                  rows={4}
                />
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button type="submit" size="lg" className="flex-1" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Survey"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
