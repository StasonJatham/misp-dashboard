import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

export const dynamic = 'force-dynamic'

export default async function DecayingModelsPage() {
  let models = [];
  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await mispClient.getDecayingModels() as any[]
      // Response structure assumption: array of { DecayingModel: ... }
      const raw = data || []
      if (Array.isArray(raw)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          models = raw.map((item: any) => item.DecayingModel || item)
      }
  } catch (e) {
      console.error("Failed to fetch decaying models", e);
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Decaying Models</h1>
      <DataTable columns={columns} data={models} />
    </div>
  )
}
