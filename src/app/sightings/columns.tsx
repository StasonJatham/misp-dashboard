"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"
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
import { deleteSighting } from "./actions"
import { toast } from "sonner"

export type Sighting = components["schemas"]["Sighting"]

const ActionsCell = ({ sighting }: { sighting: Sighting }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            const result = await deleteSighting(sighting.id!)
            if (result.success) {
                toast.success("Sighting deleted")
            } else {
                toast.error(result.error || "Failed to delete sighting")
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
                        Delete Sighting
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the sighting.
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

export const columns: ColumnDef<Sighting>[] = [
  {
    accessorKey: "date_sighting",
    header: "Date",
    cell: ({ row }) => {
      const ts = row.getValue("date_sighting") as number
      return ts ? format(new Date(ts * 1000), "yyyy-MM-dd HH:mm") : "-"
    },
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
        const type = row.getValue("type") as string
        return type === '0' ? 'Sighting' : (type === '1' ? 'False Positive' : type)
    }
  },
  {
    accessorKey: "source",
    header: "Source",
  },
  {
    accessorKey: "event_id",
    header: "Event",
    cell: ({ row }) => {
      const eventId = row.getValue("event_id")
      return eventId ? (
        <Link href={`/events/${eventId}`} className="text-blue-500 hover:underline">
          {String(eventId)}
        </Link>
      ) : "-"
    },
  },
  {
    accessorKey: "attribute_id",
    header: "Attribute ID",
  },
  {
    accessorKey: "Organisation.name",
    header: "Org",
    cell: ({ row }) => row.original.Organisation?.name || "-"
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell sighting={row.original} />
  }
]
