import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"
import { AddWarninglistDialog } from "@/components/warninglists/add-warninglist-dialog"

export const dynamic = 'force-dynamic'

export default async function WarninglistsPage() {
  let warninglists = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getWarninglists() as any[];
    const raw = data || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    warninglists = Array.isArray(raw) ? raw.map((item: any) => item.Warninglist || item) : [];
  } catch (e) {
      console.error("Failed to fetch warninglists", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Warninglists" 
        description="MISP warninglists are lists of well-known indicators that can be associated to potential false positives, errors or mistakes."
        externalDocs="https://www.circl.lu/doc/misp/warninglists/"
      >
        <AddWarninglistDialog />
      </PageHeader>
      <DataTable columns={columns} data={warninglists} />
    </div>
  )
}
