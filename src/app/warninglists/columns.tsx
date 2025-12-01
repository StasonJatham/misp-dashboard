"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { toggleWarninglist, deleteWarninglist } from "./actions"
import { toast } from "sonner"
import { useState } from "react"
import { EditWarninglistDialog } from "@/components/warninglists/edit-warninglist-dialog"
import { Trash } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export type Warninglist = {
  id: string
  name: string
  type: string
  description: string
  version: string
  enabled: boolean
  warninglist_entry_count: string
}

const StatusCell = ({ warninglist }: { warninglist: Warninglist }) => {
    const [enabled, setEnabled] = useState(warninglist.enabled)
    const [isLoading, setIsLoading] = useState(false)

    const handleToggle = async (checked: boolean) => {
        setIsLoading(true)
        // Optimistic update
        setEnabled(checked)
        try {
            const result = await toggleWarninglist(warninglist.id)
            if (!result.success) {
                // Revert if failed
                setEnabled(!checked)
                toast.error(result.error || "Failed to update warninglist status")
            } else {
                toast.success(`Warninglist ${checked ? 'enabled' : 'disabled'}`)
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

export const columns: ColumnDef<Warninglist>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => <Badge variant="outline">{row.getValue("type")}</Badge>,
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
    cell: ({ row }) => <StatusCell warninglist={row.original} />,
  },
  {
    accessorKey: "warninglist_entry_count",
    header: "Entries",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const warninglist = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isDeleting, setIsDeleting] = useState(false)

      const handleDelete = async () => {
        setIsDeleting(true)
        try {
          const result = await deleteWarninglist(warninglist.id)
          if (result.success) {
            toast.success("Warninglist deleted")
          } else {
            toast.error("Failed to delete warninglist")
          }
        } catch {
          toast.error("An error occurred")
        } finally {
          setIsDeleting(false)
        }
      }

      return (
        <div className="flex items-center gap-2">
          <EditWarninglistDialog warninglist={warninglist} />
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <Trash className="h-4 w-4 text-destructive" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the warninglist.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} disabled={isDeleting} className="bg-destructive hover:bg-destructive/90">
                  {isDeleting ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )
    },
  },
]
