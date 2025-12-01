import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function TaxonomiesPage() {
  let taxonomies = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getTaxonomies() as any[];
    const raw = data || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    taxonomies = Array.isArray(raw) ? raw.map((item: any) => item.Taxonomy || item) : [];
  } catch (e) {
      console.error("Failed to fetch taxonomies", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Taxonomies" 
        description="MISP Taxonomies is a set of common classification libraries to tag, classify and organise information. Taxonomy allows to express the same vocabulary among a distributed set of users and organisations."
        externalDocs="https://www.circl.lu/doc/misp/taxonomy/#taxonomies"
      />
      <DataTable columns={columns} data={taxonomies} />
    </div>
  )
}
