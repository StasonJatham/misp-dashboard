import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function JobsPage() {
  let jobs = [];
  let error = null;

  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await mispClient.getJobs() as any[]
      // Assuming response is array of { Job: ... }
      const raw = data || []
      if (Array.isArray(raw)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          jobs = raw.map((item: any) => item.Job || item);
      }
  } catch (e) {
      console.error("Failed to fetch jobs", e);
      error = e instanceof Error ? e.message : "An unknown error occurred";
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Background Jobs" 
        description="Monitor and manage background processing jobs in your MISP instance."
      />
      
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load jobs: {error}. Please check your MISP connection and permissions.
          </AlertDescription>
        </Alert>
      )}

      <DataTable columns={columns} data={jobs} />
    </div>
  )
}
