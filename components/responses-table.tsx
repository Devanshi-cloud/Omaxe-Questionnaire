"use client"

import type { QuestionnaireResponse } from "@/lib/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ResponsesTableProps {
  responses: QuestionnaireResponse[]
}

export function ResponsesTable({ responses }: ResponsesTableProps) {
  if (responses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Responses</CardTitle>
          <CardDescription>No responses yet</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Responses</CardTitle>
        <CardDescription>Latest survey submissions from employees</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>AI Awareness</TableHead>
                <TableHead>Training Interest</TableHead>
                <TableHead>Submitted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {responses.slice(0, 10).map((response) => (
                <TableRow key={response.id}>
                  <TableCell className="font-medium">{response.employeeDetails.name}</TableCell>
                  <TableCell>{response.employeeDetails.department}</TableCell>
                  <TableCell>{response.employeeDetails.designation}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        response.responses.q1 === "Very aware"
                          ? "default"
                          : response.responses.q1 === "Somewhat aware"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {response.responses.q1}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        response.responses.q6 === "Yes, very interested"
                          ? "default"
                          : response.responses.q6 === "Somewhat interested"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {response.responses.q6}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(response.submittedAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
