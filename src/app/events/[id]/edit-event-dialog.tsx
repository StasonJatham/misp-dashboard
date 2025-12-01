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
import { editEvent } from "./actions"
import { useState } from "react"
import { toast } from "sonner"
import { Pencil } from "lucide-react"
import { components } from "@/lib/schema"

type Event = components["schemas"]["ExtendedEvent"]

export function EditEventDialog({ event }: { event: Event }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const result = await editEvent(event.id!, formData)

    setLoading(false)

    if (result.success) {
      setOpen(false)
      toast.success("Event updated successfully")
    } else {
      toast.error(result.error || "Failed to update event")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Event</DialogTitle>
          <DialogDescription>
            Update event details.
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
                defaultValue={event.info}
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
                defaultValue={event.date}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="distribution" className="text-right">
                Distribution
              </Label>
              <Select name="distribution" defaultValue={event.distribution}>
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
              <Select name="threat_level_id" defaultValue={event.threat_level_id}>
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
              <Select name="analysis" defaultValue={event.analysis}>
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
              {loading ? "Updating..." : "Update Event"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
