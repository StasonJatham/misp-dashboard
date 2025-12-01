"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Play, Pause, RefreshCw, Trash } from "lucide-react"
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
import { enableFeed, disableFeed, fetchFromFeed, deleteFeed, toggleFeedCaching } from "./actions"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export type Feed = {
  id: string
  name: string
  provider: string
  url: string
  enabled: boolean
  caching_enabled: boolean
  source_format: string
  cache_timestamp?: string
}

export const columns: ColumnDef<Feed>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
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
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "provider",
    header: "Provider",
    cell: ({ row }) => {
      const provider = row.getValue("provider") as string
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="max-w-[150px] truncate cursor-help">
                {provider}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{provider}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )
    }
  },
  {
    accessorKey: "url",
    header: "URL",
    cell: ({ row }) => {
        return <div className="max-w-[300px] truncate" title={row.getValue("url")}>{row.getValue("url")}</div>
    }
  },
  {
    accessorKey: "source_format",
    header: "Format",
    cell: ({ row }) => <Badge variant="outline">{row.getValue("source_format")}</Badge>,
  },
  {
    accessorKey: "enabled",
    header: "Status",
    cell: ({ row }) => {
      const enabled = row.getValue("enabled")
      return (
        <Badge variant={enabled ? "default" : "secondary"}>
          {enabled ? "Enabled" : "Disabled"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "caching_enabled",
    header: "Caching",
    cell: ({ row }) => {
        const feed = row.original
        return <CachingToggle feed={feed} />
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <FeedActions feed={row.original} />,
  },
]

function FeedActions({ feed }: { feed: Feed }) {
  const router = useRouter()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleEnable = async () => {
      try {
          await enableFeed(feed.id)
          toast.success("Feed enabled")
          router.refresh()
      } catch {
          toast.error("Failed to enable feed")
      }
  }

  const handleDisable = async () => {
    try {
        await disableFeed(feed.id)
        toast.success("Feed disabled")
        router.refresh()
    } catch {
        toast.error("Failed to disable feed")
    }
  }

  const handleFetch = async () => {
    try {
        toast.info("Fetching feed...")
        await fetchFromFeed(feed.id)
        toast.success("Feed fetch triggered")
    } catch {
        toast.error("Failed to trigger fetch")
    }
  }

  const handleDelete = async () => {
      setIsDeleting(true)
      try {
          const result = await deleteFeed(feed.id)
          if (result.success) {
              toast.success("Feed deleted")
              router.refresh()
          } else {
              toast.error(result.error || "Failed to delete feed")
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
        <DropdownMenuItem onClick={() => navigator.clipboard.writeText(feed.url)}>
          Copy URL
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {feed.enabled ? (
             <DropdownMenuItem onClick={handleDisable}>
             <Pause className="mr-2 h-4 w-4" /> Disable
           </DropdownMenuItem>
        ) : (
            <DropdownMenuItem onClick={handleEnable}>
            <Play className="mr-2 h-4 w-4" /> Enable
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={handleFetch}>
          <RefreshCw className="mr-2 h-4 w-4" /> Fetch Now
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
            <Trash className="mr-2 h-4 w-4" /> Delete Feed
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the feed.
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

function CachingToggle({ feed }: { feed: Feed }) {
    const [isEnabled, setIsEnabled] = useState(feed.caching_enabled)
    const router = useRouter()

    const handleToggle = async (checked: boolean) => {
        setIsEnabled(checked) // Optimistic update
        try {
            const result = await toggleFeedCaching(feed.id, checked)
            if (!result.success) {
                setIsEnabled(!checked) // Revert on failure
                toast.error(result.error || "Failed to toggle caching")
            } else {
                toast.success(`Caching ${checked ? 'enabled' : 'disabled'}`)
                router.refresh()
            }
        } catch {
            setIsEnabled(!checked)
            toast.error("Failed to toggle caching")
        }
    }

    return (
        <div className="flex items-center space-x-2">
            <Switch checked={isEnabled} onCheckedChange={handleToggle} />
            <span className="text-xs text-muted-foreground">{isEnabled ? "On" : "Off"}</span>
        </div>
    )
}
