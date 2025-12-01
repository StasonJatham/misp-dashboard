"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { format } from "date-fns"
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
import { deleteAuthKey } from "./actions"
import { toast } from "sonner"

export type AuthKey = {
  id: string
  authkey: string
  comment: string
  created: string
  expiration: string | null
  last_used: string | null
  read_only: boolean
  user_id: string
}

const ActionsCell = ({ authKey }: { authKey: AuthKey }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            const result = await deleteAuthKey(authKey.id)
            if (result.success) {
                toast.success("Auth key deleted successfully")
            } else {
                toast.error(result.error || "Failed to delete auth key")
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
                        Delete Key
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the authentication key.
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

export const columns: ColumnDef<AuthKey>[] = [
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
    accessorKey: "authkey",
    header: "Auth Key",
    cell: ({ row }) => {
      const key = row.getValue("authkey") as string
      if (!key) return <div className="font-mono text-muted-foreground">Hidden</div>
      // Show only first 4 and last 4 characters for security, unless it's a new key (which we might handle differently, but for listing usually it's masked or partial)
      // Actually MISP usually shows the first 4 and last 4.
      return <div className="font-mono">{key.substring(0, 4)}...{key.substring(key.length - 4)}</div>
    },
  },
  {
    accessorKey: "comment",
    header: "Comment",
  },
  {
    accessorKey: "read_only",
    header: "Type",
    cell: ({ row }) => {
      const isReadOnly = row.getValue("read_only") as boolean
      return (
        <Badge variant={isReadOnly ? "secondary" : "default"}>
          {isReadOnly ? "Read Only" : "Read / Write"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "created",
    header: "Created",
    cell: ({ row }) => {
      const date = row.getValue("created")
      if (!date) return "-"
      return format(new Date(Number(date) * 1000), "yyyy-MM-dd HH:mm")
    },
  },
  {
    accessorKey: "expiration",
    header: "Expiration",
    cell: ({ row }) => {
      const date = row.getValue("expiration")
      if (!date) return <span className="text-muted-foreground">Never</span>
      return format(new Date(Number(date) * 1000), "yyyy-MM-dd HH:mm")
    },
  },
  {
    accessorKey: "last_used",
    header: "Last Used",
    cell: ({ row }) => {
      const date = row.getValue("last_used")
      if (!date) return <span className="text-muted-foreground">Never</span>
      return format(new Date(Number(date) * 1000), "yyyy-MM-dd HH:mm")
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell authKey={row.original} />
  }
]
