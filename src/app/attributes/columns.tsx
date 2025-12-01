"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { format } from "date-fns"
import Link from "next/link"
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
} from "@/components/ui/alert-dialog"
import { useState } from "react"
import { deleteAttribute } from "./actions"
import { toast } from "sonner"

export type Attribute = components["schemas"]["Attribute"]

const ActionsCell = ({ attribute }: { attribute: Attribute }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            const result = await deleteAttribute(attribute.id!)
            if (result.success) {
                toast.success("Attribute deleted")
            } else {
                toast.error(result.error || "Failed to delete attribute")
            }
        } catch {
            toast.error("An error occurred")
        } finally {
            setIsDeleting(false)
            setShowDeleteDialog(false)
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
                        <Trash className="mr-2 h-4 w-4" />
                        Delete Attribute
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the attribute.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} disabled={isDeleting} className="bg-red-600 hover:bg-red-700">
                            {isDeleting ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export const columns: ColumnDef<Attribute>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "timestamp",
    header: "Date",
    cell: ({ row }) => {
      const ts = row.getValue("timestamp") as number
      return format(new Date(ts * 1000), "yyyy-MM-dd")
    },
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "to_ids",
    header: "IDS",
    cell: ({ row }) => {
      const toIds = row.getValue("to_ids") as boolean
      return (
        <Badge variant={toIds ? "destructive" : "outline"}>
          {toIds ? "Yes" : "No"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "value",
    header: "Value",
    cell: ({ row }) => {
      return <div className="font-mono truncate max-w-[300px]">{row.getValue("value")}</div>
    },
  },
  {
    accessorKey: "event_id",
    header: "Event",
    cell: ({ row }) => {
      const eventId = row.getValue("event_id")
      return (
        <Link href={`/events/${eventId}`} className="text-primary hover:underline">
          {String(eventId)}
        </Link>
      )
    },
  },
  {
    accessorKey: "comment",
    header: "Comment",
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell attribute={row.original} />
  }
]
