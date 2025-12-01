"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createEvent } from "./actions"
import { useState } from "react"
import { toast } from "sonner"
import { Plus } from "lucide-react"

export function CreateEventDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    const result = await createEvent(formData)

    setLoading(false)

    if (result.success) {
      setOpen(false)
      toast.success("Event created successfully")
    } else {
      toast.error(result.error || "Failed to create event")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 md:mr-2" />
          <span className="hidden md:inline">Create Event</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Event</DialogTitle>
          <DialogDescription>
            Add a new event to the MISP instance.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="info" className="text-right">
                Info
              </Label>
              <Input
                id="info"
                name="info"
                placeholder="Event description"
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                Date
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                defaultValue={new Date().toISOString().split('T')[0]}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="distribution" className="text-right">
                Distribution
              </Label>
              <Select name="distribution" defaultValue="0">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select distribution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Your Organisation</SelectItem>
                  <SelectItem value="1">This Community</SelectItem>
                  <SelectItem value="2">Connected Communities</SelectItem>
                  <SelectItem value="3">All Communities</SelectItem>
                  <SelectItem value="4">Sharing Group</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="threat_level_id" className="text-right">
                Threat Level
              </Label>
              <Select name="threat_level_id" defaultValue="4">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select threat level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">High</SelectItem>
                  <SelectItem value="2">Medium</SelectItem>
                  <SelectItem value="3">Low</SelectItem>
                  <SelectItem value="4">Undefined</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="analysis" className="text-right">
                Analysis
              </Label>
              <Select name="analysis" defaultValue="0">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select analysis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Initial</SelectItem>
                  <SelectItem value="1">Ongoing</SelectItem>
                  <SelectItem value="2">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Event"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
