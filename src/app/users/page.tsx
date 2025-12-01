import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddUserDialog } from "@/components/users/add-user-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function UsersPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getUsers() as any[]
  // Response is usually array of { User: ..., Role: ..., Organisation: ... }
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const users = Array.isArray(raw) ? raw.map((item: any) => item.User || item) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Users" 
        description="As an admin (not to be confused with Org Admin), you can set up new accounts for users, edit user profiles, delete them, or just have a look at all the viewers' profiles."
        externalDocs="https://www.circl.lu/doc/misp/administration/#users"
      >
        <AddUserDialog />
      </PageHeader>
      <DataTable columns={columns} data={users} />
    </div>
  )
}
