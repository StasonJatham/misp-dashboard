import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddTagDialog } from "@/components/tags/add-tag-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function TagsPage() {
  let tags = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getTags() as any;
    let raw = data || [];
    
    // Handle wrapped response
    if (!Array.isArray(raw) && raw.Tag) {
        raw = raw.Tag;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tags = Array.isArray(raw) ? raw.map((item: any) => item.Tag || item) : [];
  } catch (e) {
    console.error("Failed to fetch tags", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Tags" 
        description="A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies"
        externalDocs="https://www.circl.lu/doc/misp/quick-start/#tags-and-taglist"
      >
        <AddTagDialog />
      </PageHeader>
      <DataTable columns={columns} data={tags} />
    </div>
  )
}
