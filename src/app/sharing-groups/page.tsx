import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddSharingGroupDialog } from "@/components/sharing-groups/add-sharing-group-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function SharingGroupsPage() {
  let sharingGroups = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getSharingGroups() as any[];
    const raw = data || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sharingGroups = Array.isArray(raw) ? raw.map((item: any) => item.SharingGroup || item) : [];
  } catch (e) {
      console.error("Failed to fetch sharing groups", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Sharing Groups" 
        description="Sharing groups in MISP are a more granular way to create re-usable distribution lists for events/attributes that allow users to include organisations from their own instance (local organisations) as well as organisations from directly, or indirectly connected instances (external organisations)."
        externalDocs="https://www.circl.lu/doc/misp/sharing/#sharing-groups"
      >
        <AddSharingGroupDialog />
      </PageHeader>
      <DataTable columns={columns} data={sharingGroups} />
    </div>
  )
}
