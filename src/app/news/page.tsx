import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

export const dynamic = 'force-dynamic'

export default async function NewsPage() {
  let news = [];
  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await mispClient.getNews() as any[]
      // Assuming response is array of { News: ... }
      const raw = data || []
      if (Array.isArray(raw)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          news = raw.map((item: any) => item.News || item);
      }
  } catch (e) {
      console.error("Failed to fetch news", e);
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">News</h1>
      <DataTable columns={columns} data={news} />
    </div>
  )
}
