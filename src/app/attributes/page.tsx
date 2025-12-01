import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTableServer } from "@/components/ui/data-table-server"
import { PageHeader } from "@/components/page-header"
import { AttributesSearch } from "./attributes-search"

export const dynamic = 'force-dynamic'

export default async function AttributesPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string; page: string; per_page: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const page = typeof params.page === 'string' ? parseInt(params.page) : 1
  const limit = typeof params.per_page === 'string' ? parseInt(params.per_page) : 10

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body: any = { limit, page };
  if (query) {
    body.value = [query, `%${query}%`]; // Search exact and wildcard
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, headers } = await mispClient.getAttributes(body) as any
  const attributes = data.response?.Attribute || data.Attribute || []
  
  let total = parseInt(headers.get('x-result-count') || '0') || data.response?.count || data.count || 0

  // If no query is present, try to get the real total from statistics because restSearch caps the count
  if (!query) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const stats = await mispClient.getAttributeStatistics("type") as any;
      if (stats) {
         const statsTotal = Object.values(stats).reduce((a: any, b: any) => Number(a) + Number(b), 0) as number;
         if (statsTotal > total) {
            total = statsTotal;
         }
      }
    } catch (e) {
      console.error("Failed to fetch attribute statistics for total count", e);
    }
  } else {
      // If there is a query, and we hit the limit (meaning X-Result-Count might be capped),
      // we can't know the true total. But we can ensure the user can click "Next".
      // If returned count == limit, assume there is at least one more page.
      if (attributes.length === limit && total <= page * limit) {
          total = (page + 1) * limit; // Fake it to allow next page
      }
  }

  const pageCount = Math.ceil(total / limit)

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Attributes" 
        description="Attributes in MISP can be network indicators (e.g. IP address), system indicators (e.g. a string in memory) or even bank account details."
        externalDocs="https://www.circl.lu/doc/misp/GLOSSARY.html#misp-attribute"
      />
      <AttributesSearch />
      <DataTableServer columns={columns} data={attributes} pageCount={pageCount} />
    </div>
  )
}
