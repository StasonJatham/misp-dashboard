"use client"

import { DataTable } from "@/components/ui/data-table"
import { columns, AuthKey } from "./columns"
import { CreateAuthKeyDialog } from "./create-auth-key-dialog"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useRouter } from "next/navigation"

interface AuthKeysTableProps {
  data: AuthKey[]
}

export function AuthKeysTable({ data }: AuthKeysTableProps) {
  const router = useRouter()

  const handleRefresh = () => {
    router.refresh()
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Auth Keys</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <CreateAuthKeyDialog onAuthKeyCreated={handleRefresh} />
        </div>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  )
}
