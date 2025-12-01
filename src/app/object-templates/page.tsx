import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddObjectTemplateDialog } from "@/components/object-templates/add-object-template-dialog"

export const dynamic = 'force-dynamic'

export default async function ObjectTemplatesPage() {
  let templates = [];
  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await mispClient.getObjectTemplates() as any[]
      // Assuming response is array of { ObjectTemplate: ... }
      const raw = data || []
      if (Array.isArray(raw)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          templates = raw.map((item: any) => item.ObjectTemplate || item);
      }
  } catch (e) {
      console.error("Failed to fetch object templates", e);
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Object Templates</h1>
        <AddObjectTemplateDialog />
      </div>
      <DataTable columns={columns} data={templates} />
    </div>
  )
}
