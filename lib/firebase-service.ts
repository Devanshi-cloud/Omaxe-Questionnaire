import { collection, addDoc, getDocs, query, orderBy, Timestamp, doc, deleteDoc, where } from "firebase/firestore"
import { db } from "./firebase"
import type { QuestionnaireResponse, AnalyticsData } from "./types"

export async function submitQuestionnaire(response: Omit<QuestionnaireResponse, "id" | "submittedAt">) {
  try {
    const docRef = await addDoc(collection(db, "questionnaire_responses"), {
      ...response,
      submittedAt: Timestamp.now(),
    })
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error("Error submitting questionnaire:", error)
    return { success: false, error: "Failed to submit questionnaire" }
  }
}

export async function getAllResponses(): Promise<QuestionnaireResponse[]> {
  try {
    const q = query(collection(db, "questionnaire_responses"), orderBy("submittedAt", "desc"))
    const querySnapshot = await getDocs(q)

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      submittedAt: doc.data().submittedAt?.toDate() || new Date(),
    })) as QuestionnaireResponse[]
  } catch (error) {
    console.error("Error fetching responses:", error)
    return []
  }
}

export async function getResponseByEmail(email: string): Promise<QuestionnaireResponse | null> {
  try {
    const q = query(collection(db, "questionnaire_responses"), where("employeeDetails.email", "==", email))
    const querySnapshot = await getDocs(q)

    if (querySnapshot.empty) {
      return null
    }

    const doc = querySnapshot.docs[0]
    return {
      id: doc.id,
      ...doc.data(),
      submittedAt: doc.data().submittedAt?.toDate() || new Date(),
    } as QuestionnaireResponse
  } catch (error) {
    console.error("Error fetching response by email:", error)
    return null
  }
}

export async function deleteResponse(responseId: string) {
  try {
    await deleteDoc(doc(db, "questionnaire_responses", responseId))
    return { success: true }
  } catch (error) {
    console.error("Error deleting response:", error)
    return { success: false, error: "Failed to delete response" }
  }
}

export function calculateAnalytics(responses: QuestionnaireResponse[]): AnalyticsData {
  const analytics: AnalyticsData = {
    totalResponses: responses.length,
    awarenessDistribution: {},
    understandingDistribution: {},
    currentUseDistribution: {},
    trainingInterestDistribution: {},
    impactDistribution: {},
    departmentDistribution: {},
    aiToolsUsed: {},
  }

  responses.forEach((response) => {
    // Q1: Awareness
    analytics.awarenessDistribution[response.responses.q1] =
      (analytics.awarenessDistribution[response.responses.q1] || 0) + 1

    // Q2: Understanding
    analytics.understandingDistribution[response.responses.q2] =
      (analytics.understandingDistribution[response.responses.q2] || 0) + 1

    // Q3: Current use
    analytics.currentUseDistribution[response.responses.q3] =
      (analytics.currentUseDistribution[response.responses.q3] || 0) + 1

    // Q6: Training interest
    analytics.trainingInterestDistribution[response.responses.q6] =
      (analytics.trainingInterestDistribution[response.responses.q6] || 0) + 1

    // Q8: Impact
    analytics.impactDistribution[response.responses.q8] = (analytics.impactDistribution[response.responses.q8] || 0) + 1

    // Department
    analytics.departmentDistribution[response.employeeDetails.department] =
      (analytics.departmentDistribution[response.employeeDetails.department] || 0) + 1

    // AI tools (Q4)
    if (response.responses.q4) {
      const tools = response.responses.q4.split(",").map((t) => t.trim())
      tools.forEach((tool) => {
        if (tool) {
          analytics.aiToolsUsed[tool] = (analytics.aiToolsUsed[tool] || 0) + 1
        }
      })
    }
  })

  return analytics
}

export function generateCSVReport(responses: QuestionnaireResponse[]): string {
  const headers = [
    "Name",
    "Email",
    "Department",
    "Designation",
    "Experience",
    "AI Awareness",
    "AI Understanding",
    "Current Use",
    "Tools Used",
    "Potential Applications",
    "Training Interest",
    "Concerns",
    "Job Impact",
    "Support Needed",
    "Additional Comments",
    "Submitted At",
  ]

  const rows = responses.map((r) =>
    [
      r.employeeDetails.name,
      r.employeeDetails.email,
      r.employeeDetails.department,
      r.employeeDetails.designation,
      r.employeeDetails.experience,
      r.responses.q1,
      r.responses.q2,
      r.responses.q3,
      r.responses.q4,
      r.responses.q5,
      r.responses.q6,
      r.responses.q7,
      r.responses.q8,
      r.responses.q9,
      r.responses.q10,
      new Date(r.submittedAt).toLocaleString(),
    ]
      .map((cell) => `"${cell}"`)
      .join(","),
  )

  return [headers.join(","), ...rows].join("\n")
}
