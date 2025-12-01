"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"
import { MoreHorizontal, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
import { deleteAnalystData } from "./actions"
import { toast } from "sonner"

export type AnalystData = components["schemas"]["AnalystData"] & { type: "note" | "opinion" | "relationship" }

const ActionsCell = ({ data }: { data: AnalystData }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            // Assuming 'uuid' is the ID, or 'id' if available. Schema usually has uuid.
            // Let's check if id or uuid is present.
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const id = (data as any).id || data.uuid;
            
            const result = await deleteAnalystData(data.type, id)
            if (result.success) {
                toast.success(`${data.type} deleted successfully`)
            } else {
                toast.error(result.error || `Failed to delete ${data.type}`)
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
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
                        <Trash className="mr-2 h-4 w-4" />
                        Delete {data.type}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the {data.type}.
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

export const columns: ColumnDef<AnalystData>[] = [
  {
    accessorKey: "uuid",
    header: "UUID",
  },
  {
    accessorKey: "object_type",
    header: "Object Type",
  },
  {
    id: "content",
    header: "Content",
    cell: ({ row }) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = row.original as any;
        return (
            <div className="max-w-[500px] truncate">
                {data.note && <span className="font-medium">{data.note}</span>}
                {data.opinion && <span className="italic">Opinion: {data.opinion}</span>}
            </div>
        )
    }
  },
  {
    accessorKey: "created",
    cell: ({ row }) => <span className="hidden md:inline">{row.getValue("created")}</span>,
    header: () => <div className="hidden md:block">Created</div>,
  },
  {
    accessorKey: "modified",
    cell: ({ row }) => <span className="hidden md:inline">{row.getValue("modified")}</span>,
    header: () => <div className="hidden md:block">Modified</div>,
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell data={row.original} />
  }
]
