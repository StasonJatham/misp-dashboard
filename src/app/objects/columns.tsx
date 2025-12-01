"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"
import { format } from "date-fns"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Trash, Eye } from "lucide-react"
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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react"
import { deleteObject } from "./actions"
import { toast } from "sonner"
import { ScrollArea } from "@/components/ui/scroll-area"

// The API returns an array of objects wrapped in { Object: ... }
// We will flatten this in the page component, so the data passed here is components["schemas"]["Object"]

export type MispObject = components["schemas"]["Object"]

const ActionsCell = ({ object }: { object: MispObject }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [showViewDialog, setShowViewDialog] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            const result = await deleteObject(object.id!)
            if (result.success) {
                toast.success("Object deleted successfully")
            } else {
                toast.error(result.error || "Failed to delete object")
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
                    <DropdownMenuItem onClick={() => setShowViewDialog(true)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
                        <Trash className="mr-2 h-4 w-4" />
                        Delete Object
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the object and its attributes.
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

            <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
                <DialogContent className="max-w-3xl max-h-[80vh]">
                    <DialogHeader>
                        <DialogTitle>Object Details: {object.name}</DialogTitle>
                        <DialogDescription>
                            ID: {object.id} | Template: {object.template_uuid}
                        </DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                        <div className="space-y-4">
                            <div>
                                <h4 className="mb-2 font-medium leading-none">Attributes</h4>
                                {object.Attribute && object.Attribute.length > 0 ? (
                                    <div className="grid gap-2">
                                        {object.Attribute.map((attr) => (
                                            <div key={attr.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                                <div className="grid gap-1">
                                                    <span className="font-medium text-sm">{attr.object_relation}</span>
                                                    <span className="text-xs text-muted-foreground">{attr.type}</span>
                                                </div>
                                                <div className="text-sm font-mono bg-muted px-2 py-1 rounded">
                                                    {attr.value}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No attributes found.</p>
                                )}
                            </div>
                        </div>
                    </ScrollArea>
                </DialogContent>
            </Dialog>
        </>
    )
}

export const columns: ColumnDef<MispObject>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>
  },
  {
    accessorKey: "meta-category",
    header: "Meta Category",
    cell: ({ row }) => <Badge variant="outline">{row.getValue("meta-category")}</Badge>
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => <div className="max-w-[300px] truncate" title={row.getValue("description") as string}>{row.getValue("description")}</div>
  },
  {
    accessorKey: "event_id",
    header: "Event",
    cell: ({ row }) => {
      const eventId = row.getValue("event_id")
      return (
        <Link href={`/events/${eventId}`} className="text-blue-500 hover:underline">
          {String(eventId)}
        </Link>
      )
    },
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
    accessorKey: "distribution",
    header: "Distribution",
    cell: ({ row }) => {
        const dist = row.getValue("distribution") as string
        const map: Record<string, string> = {
            "0": "Your Organisation",
            "1": "This Community",
            "2": "Connected Communities",
            "3": "All Communities",
            "4": "Sharing Group"
        }
        return <span className="text-sm text-muted-foreground">{map[dist] || dist}</span>
    }
  },
  {
    accessorKey: "Attribute",
    header: "Attributes",
    cell: ({ row }) => {
        const attributes = row.original.Attribute
        return attributes ? attributes.length : 0
    }
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell object={row.original} />
  }
]
