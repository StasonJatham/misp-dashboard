"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { enableNoticelist, disableNoticelist, deleteNoticelist } from "./actions"
import { useState } from "react"
import { toast } from "sonner"

export type Noticelist = components["schemas"]["Noticelist"]

export const columns: ColumnDef<Noticelist>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "version",
    header: "Version",
  },
  {
    accessorKey: "enabled",
    header: "Enabled",
    cell: ({ row }) => {
      const noticelist = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [enabled, setEnabled] = useState(noticelist.enabled)

      const handleToggle = async (checked: boolean) => {
        // Optimistic update
        setEnabled(checked)
        try {
          if (checked) {
            await enableNoticelist(noticelist.id!)
            toast.success("Noticelist enabled")
          } else {
            await disableNoticelist(noticelist.id!)
            toast.success("Noticelist disabled")
          }
        } catch {
          // Revert on error
          setEnabled(!checked)
          toast.error("Failed to update noticelist status")
        }
      }

      return (
        <Switch
          checked={enabled}
          onCheckedChange={handleToggle}
        />
      )
    },
  },
  {
    accessorKey: "warninglist_entry_count",
    header: "Entries",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const noticelist = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isDeleting, setIsDeleting] = useState(false)

      const handleDelete = async () => {
        setIsDeleting(true)
        try {
          const result = await deleteNoticelist(noticelist.id!)
          if (result.success) {
            toast.success("Noticelist deleted")
          } else {
            toast.error("Failed to delete noticelist")
          }
        } catch {
          toast.error("An error occurred")
        } finally {
          setIsDeleting(false)
        }
      }

      return (
        <AlertDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-red-600">
                  <Trash className="mr-2 h-4 w-4" />
                  Delete Noticelist
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the noticelist
                &quot;{noticelist.name}&quot;.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700"
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )
    },
  },
]
