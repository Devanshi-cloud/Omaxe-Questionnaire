"use client"

import { useEffect, useState } from "react"
import type { QuestionnaireResponse, AnalyticsData } from "@/lib/types"
import { getAllResponses, calculateAnalytics, generateCSVReport } from "@/lib/firebase-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnalyticsChart } from "@/components/analytics-chart"
import { ResponsesTable } from "@/components/responses-table"
import { Download, FileSpreadsheet, Loader2, RefreshCw, Users, LogOut } from "lucide-react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"

function AdminDashboard() {
  const router = useRouter()
  const [responses, setResponses] = useState<QuestionnaireResponse[]>([])
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    const data = await getAllResponses()
    setResponses(data)
    setAnalytics(calculateAnalytics(data))
    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchData()
  }

  const handleDownloadCSV = () => {
    const csv = generateCSVReport(responses)
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `omaxe-ai-survey-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/admin/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
            <p className="text-slate-600">AI Awareness Survey Analytics</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
            <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
              {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
              Refresh
            </Button>
            <Button onClick={handleDownloadCSV} disabled={responses.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics?.totalResponses || 0}</div>
              <p className="text-xs text-muted-foreground">Survey submissions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Departments</CardTitle>
              <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {analytics ? Object.keys(analytics.departmentDistribution).length : 0}
              </div>
              <p className="text-xs text-muted-foreground">Unique departments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Training Interest</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {analytics
                  ? Math.round(
                      ((analytics.trainingInterestDistribution["Yes, very interested"] || 0) /
                        analytics.totalResponses) *
                        100,
                    )
                  : 0}
                %
              </div>
              <p className="text-xs text-muted-foreground">Very interested in training</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Tools Used</CardTitle>
              <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics ? Object.keys(analytics.aiToolsUsed).length : 0}</div>
              <p className="text-xs text-muted-foreground">Different tools mentioned</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        {analytics && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <AnalyticsChart
              title="AI Awareness Level"
              description="How aware employees are of AI"
              data={Object.entries(analytics.awarenessDistribution).map(([name, value]) => ({ name, value }))}
              type="pie"
            />

            <AnalyticsChart
              title="AI Understanding"
              description="Employee rating of AI understanding"
              data={Object.entries(analytics.understandingDistribution).map(([name, value]) => ({ name, value }))}
            />

            <AnalyticsChart
              title="Current AI Usage"
              description="Frequency of AI tool usage"
              data={Object.entries(analytics.currentUseDistribution).map(([name, value]) => ({ name, value }))}
              type="pie"
            />

            <AnalyticsChart
              title="Training Interest"
              description="Interest in AI training programs"
              data={Object.entries(analytics.trainingInterestDistribution).map(([name, value]) => ({ name, value }))}
            />

            <AnalyticsChart
              title="Expected Job Impact"
              description="How employees think AI will affect their jobs"
              data={Object.entries(analytics.impactDistribution).map(([name, value]) => ({ name, value }))}
            />

            <AnalyticsChart
              title="Department Distribution"
              description="Responses by department"
              data={Object.entries(analytics.departmentDistribution).map(([name, value]) => ({ name, value }))}
            />
          </div>
        )}

        {/* Responses Table */}
        <ResponsesTable responses={responses} />
      </div>
    </div>
  )
}

export default function AdminPage() {
  return (
    <AuthGuard>
      <AdminDashboard />
    </AuthGuard>
  )
}
