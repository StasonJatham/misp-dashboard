"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { toggleTaxonomy } from "./actions"
import { toast } from "sonner"
import { useState } from "react"

export type Taxonomy = {
  id: string
  namespace: string
  description: string
  version: string
  enabled: boolean
  exclusive: boolean
}

const StatusCell = ({ taxonomy }: { taxonomy: Taxonomy }) => {
    const [enabled, setEnabled] = useState(taxonomy.enabled)
    const [isLoading, setIsLoading] = useState(false)

    const handleToggle = async (checked: boolean) => {
        setIsLoading(true)
        // Optimistic update
        setEnabled(checked)
        try {
            const result = await toggleTaxonomy(taxonomy.id, checked)
            if (!result.success) {
                // Revert if failed
                setEnabled(!checked)
                toast.error(result.error || "Failed to update taxonomy status")
            } else {
                toast.success(`Taxonomy ${checked ? 'enabled' : 'disabled'}`)
            }
        } catch {
            setEnabled(!checked)
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex items-center space-x-2">
            <Switch 
                checked={enabled} 
                onCheckedChange={handleToggle} 
                disabled={isLoading}
            />
            <Badge variant={enabled ? "default" : "secondary"}>
                {enabled ? "Enabled" : "Disabled"}
            </Badge>
        </div>
    )
}

export const columns: ColumnDef<Taxonomy>[] = [
  {
    accessorKey: "namespace",
    header: "Namespace",
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => <div className="max-w-[400px] truncate" title={row.getValue("description")}>{row.getValue("description")}</div>,
  },
  {
    accessorKey: "version",
    header: "Version",
  },
  {
    accessorKey: "enabled",
    header: "Status",
    cell: ({ row }) => <StatusCell taxonomy={row.original} />,
  },
  {
    accessorKey: "exclusive",
    header: "Exclusive",
    cell: ({ row }) => {
        const exclusive = row.getValue("exclusive")
        return (
          <Badge variant={exclusive ? "outline" : "secondary"}>
            {exclusive ? "Yes" : "No"}
          </Badge>
        )
      },
  },
]
