import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddOrganisationDialog } from "@/components/organisations/add-organisation-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function OrganisationsPage() {
  let organisations = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getOrganisations() as any[];
    const raw = data || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    organisations = Array.isArray(raw) ? raw.map((item: any) => item.Organisation || item) : [];
  } catch (e) {
      console.error("Failed to fetch organisations", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Organisations" 
        description="Each users belongs to an organisation. As admin, you can manage these organisations."
        externalDocs="https://www.circl.lu/doc/misp/administration/#organisations"
      >
        <AddOrganisationDialog />
      </PageHeader>
      <DataTable columns={columns} data={organisations} />
    </div>
  )
}
