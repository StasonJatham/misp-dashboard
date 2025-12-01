"use client"

import { Row } from "@tanstack/react-table"
import { Feed } from "@/app/feeds/columns"
import { Button } from "@/components/ui/button"
import { enableFeed, disableFeed, deleteFeed } from "@/app/feeds/actions"
import { toast } from "sonner"
import { useState } from "react"
import { Loader2, Trash, CheckCircle, XCircle } from "lucide-react"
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

interface FeedBulkActionsProps {
  rows: Row<Feed>[]
}

export function FeedBulkActions({ rows }: FeedBulkActionsProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleEnableAll = async () => {
    setIsLoading(true)
    try {
      await Promise.all(rows.map(row => enableFeed(row.original.id)))
      toast.success(`Enabled ${rows.length} feeds`)
    } catch {
      toast.error("Failed to enable feeds")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDisableAll = async () => {
    setIsLoading(true)
    try {
      await Promise.all(rows.map(row => disableFeed(row.original.id)))
      toast.success(`Disabled ${rows.length} feeds`)
    } catch {
      toast.error("Failed to disable feeds")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteAll = async () => {
    setIsLoading(true)
    try {
      await Promise.all(rows.map(row => deleteFeed(row.original.id)))
      toast.success(`Deleted ${rows.length} feeds`)
    } catch {
      toast.error("Failed to delete feeds")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground mr-2">
        {rows.length} selected
      </span>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleEnableAll} 
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
        Enable
      </Button>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleDisableAll} 
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <XCircle className="mr-2 h-4 w-4" />}
        Disable
      </Button>
      
      <AlertDialog>
        <AlertDialogTrigger asChild>
            <Button 
                variant="destructive" 
                size="sm" 
                disabled={isLoading}
            >
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash className="mr-2 h-4 w-4" />}
                Delete
            </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This will permanently delete {rows.length} feeds. This action cannot be undone.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteAll} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
