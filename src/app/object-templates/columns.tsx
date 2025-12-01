"use client"

import { ColumnDef } from "@tanstack/react-table"
import { EditObjectTemplateDialog } from "@/components/object-templates/edit-object-template-dialog"
import { deleteObjectTemplate } from "./actions"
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
import { toast } from "sonner"
import { useState } from "react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ObjectTemplate = any

export const columns: ColumnDef<ObjectTemplate>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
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
    id: "actions",
    cell: ({ row }) => {
      const template = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isDeleting, setIsDeleting] = useState(false)

      const handleDelete = async () => {
        setIsDeleting(true)
        try {
          const result = await deleteObjectTemplate(template.id)
          if (result.success) {
            toast.success("Object Template deleted")
          } else {
            toast.error("Failed to delete object template")
          }
        } catch {
          toast.error("An error occurred")
        } finally {
          setIsDeleting(false)
        }
      }

      return (
        <div className="flex items-center gap-2">
          <EditObjectTemplateDialog template={template} />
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
                  This action cannot be undone. This will permanently delete the object template.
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
