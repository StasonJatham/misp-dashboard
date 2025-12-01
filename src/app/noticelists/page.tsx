import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"
import { AddNoticelistDialog } from "@/components/noticelists/add-noticelist-dialog"

export const dynamic = 'force-dynamic'

export default async function NoticelistsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getNoticelists() as any[]
  // Assuming response is array of { Noticelist: ... } or just array
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const noticelists = Array.isArray(raw) ? raw.map((item: any) => item.Noticelist || item) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Noticelists" 
        description="Notice lists to inform MISP users of the legal, privacy, policy or even technical implications of using specific attributes, categories or objects."
        externalDocs="https://www.circl.lu/doc/misp/noticelists/"
      >
        <AddNoticelistDialog />
      </PageHeader>
      <DataTable columns={columns} data={noticelists} />
    </div>
  )
}
