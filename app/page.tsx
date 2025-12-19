import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Omaxe AI Awareness Survey</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Help us understand how artificial intelligence can enhance our workplace. Your insights will shape our AI
              adoption strategy.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 hover:border-blue-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Employee Survey</CardTitle>
                <CardDescription className="text-base">
                  Complete the questionnaire to share your thoughts on AI in the workplace
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/survey">
                  <Button size="lg" className="w-full">
                    Start Survey
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-emerald-500 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-emerald-600" />
                </div>
                <CardTitle className="text-2xl">Admin Dashboard</CardTitle>
                <CardDescription className="text-base">
                  View analytics, visualizations, and download reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin">
                  <Button size="lg" variant="outline" className="w-full bg-transparent">
                    View Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Info Section */}
          <div className="mt-12 p-6 bg-white rounded-lg border">
            <h2 className="text-xl font-semibold text-slate-900 mb-3">About This Survey</h2>
            <p className="text-slate-600 leading-relaxed">
              This questionnaire aims to assess the current level of AI awareness, understanding, and usage within
              Omaxe. Your responses will help us identify training needs, address concerns, and develop strategies to
              leverage AI effectively across our organization.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
