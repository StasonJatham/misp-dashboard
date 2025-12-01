"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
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
import { deleteOrganisation } from "./actions"
import { useState } from "react"
import { toast } from "sonner"

export type Organisation = {
  id: string
  name: string
  uuid: string
  description: string
  nationality: string
  sector: string
  type: string
  local: boolean
  user_count: string
}

export const columns: ColumnDef<Organisation>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "uuid",
    header: "UUID",
    cell: ({ row }) => <div className="font-mono text-xs">{row.getValue("uuid")}</div>,
  },
  {
    accessorKey: "nationality",
    header: "Nationality",
  },
  {
    accessorKey: "sector",
    header: "Sector",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "local",
    header: "Local",
    cell: ({ row }) => {
      const isLocal = row.getValue("local")
      return (
        <Badge variant={isLocal ? "default" : "secondary"}>
          {isLocal ? "Yes" : "No"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "user_count",
    header: "Users",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const organisation = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isDeleting, setIsDeleting] = useState(false)

      const handleDelete = async () => {
        setIsDeleting(true)
        try {
          const result = await deleteOrganisation(organisation.id)
          if (result.success) {
            toast.success("Organisation deleted")
          } else {
            toast.error("Failed to delete organisation")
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
                  Delete Organisation
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the organisation
                &quot;{organisation.name}&quot;.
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
