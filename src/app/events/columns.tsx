"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash, Upload } from "lucide-react"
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
import { deleteEvent, publishEvent } from "./actions"
import Link from "next/link"
import { toast } from "sonner"
import { useState } from "react"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Event = {
  id: string
  info: string
  date: string
  org: string
  published: boolean
  threat_level_id: string
  analysis: string
  attribute_count: string
}

export const columns: ColumnDef<Event>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value: boolean | "indeterminate") => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value: boolean | "indeterminate") => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "info",
    header: "Info",
    cell: ({ row }) => {
        return (
            <Link href={`/events/${row.original.id}`} className="font-medium text-primary hover:underline">
                {row.getValue("info")}
            </Link>
        )
    }
  },
  {
    accessorKey: "org",
    header: "Org",
  },
  {
    accessorKey: "threat_level_id",
    header: "Threat Level",
    cell: ({ row }) => {
      const level = row.getValue("threat_level_id") as string
      const map: Record<string, string> = {
          "1": "High",
          "2": "Medium",
          "3": "Low",
          "4": "Undefined"
      }
      return <Badge variant={level === "1" ? "destructive" : "secondary"}>{map[level] || level}</Badge>
    },
  },
  {
    accessorKey: "analysis",
    header: "Analysis",
    cell: ({ row }) => {
      const analysis = row.getValue("analysis") as string
      const map: Record<string, string> = {
          "0": "Initial",
          "1": "Ongoing",
          "2": "Completed"
      }
      return <Badge variant="outline">{map[analysis] || analysis}</Badge>
    },
  },
  {
    accessorKey: "published",
    header: "Status",
    cell: ({ row }) => {
      const isPublished = row.getValue("published") as boolean
      return (
        <Badge variant={isPublished ? "default" : "outline"}>
          {isPublished ? "Published" : "Draft"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "attribute_count",
    header: "Attributes",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const event = row.original
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isDeleting, setIsDeleting] = useState(false)
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isPublishing, setIsPublishing] = useState(false)

      const handleDelete = async () => {
        setIsDeleting(true)
        try {
          const result = await deleteEvent(event.id)
          if (result.success) {
            toast.success("Event deleted")
          } else {
            toast.error("Failed to delete event")
          }
        } catch {
          toast.error("An error occurred")
        } finally {
          setIsDeleting(false)
        }
      }

      const handlePublish = async () => {
        setIsPublishing(true)
        try {
          const result = await publishEvent(event.id)
          if (result.success) {
            toast.success("Event published")
          } else {
            toast.error("Failed to publish event")
          }
        } catch {
          toast.error("An error occurred")
        } finally {
          setIsPublishing(false)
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
              <DropdownMenuItem onClick={handlePublish} disabled={isPublishing}>
                <Upload className="mr-2 h-4 w-4" />
                {isPublishing ? "Publishing..." : "Publish Event"}
              </DropdownMenuItem>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-red-600">
                  <Trash className="mr-2 h-4 w-4" />
                  Delete Event
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the event
                &quot;{event.info}&quot;.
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
