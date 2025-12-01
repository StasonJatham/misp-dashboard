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
import { Checkbox } from "@/components/ui/checkbox"
import { createAttribute } from "./actions"
import { useState } from "react"
import { toast } from "sonner"
import { Plus } from "lucide-react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CreateAttributeDialog({ eventId, attributeTypes }: { eventId: string, attributeTypes?: any }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("")

  // Extract categories and types
  const categories = attributeTypes?.categories 
    ? Object.keys(attributeTypes.categories) 
    : ["Network activity", "Payload delivery", "Artifacts dropped", "External analysis", "Financial fraud", "Other"]
  
  const getTypesForCategory = (category: string) => {
      if (!category || !attributeTypes?.categories?.[category]) return []
      return attributeTypes.categories[category].types || []
  }

  const availableTypes = selectedCategory ? getTypesForCategory(selectedCategory) : []

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    const result = await createAttribute(eventId, formData)

    setLoading(false)

    if (result.success) {
      setOpen(false)
      toast.success("Attribute created successfully")
      setSelectedCategory("")
    } else {
      toast.error(result.error || "Failed to create attribute")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Attribute
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Attribute</DialogTitle>
          <DialogDescription>
            Add a new attribute to this event.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select 
                name="category" 
                required 
                onValueChange={(val) => setSelectedCategory(val)}
                value={selectedCategory}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat: string) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              {availableTypes.length > 0 ? (
                  <Select name="type" required>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[200px]">
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {availableTypes.map((t: string) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              ) : (
                  <Input
                    id="type"
                    name="type"
                    placeholder="e.g. ip-dst, url, md5"
                    className="col-span-3"
                    required
                  />
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="value" className="text-right">
                Value
              </Label>
              <Input
                id="value"
                name="value"
                placeholder="Attribute value"
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="comment" className="text-right">
                Comment
              </Label>
              <Input
                id="comment"
                name="comment"
                placeholder="Optional comment"
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="to_ids" className="text-right">
                IDS
              </Label>
              <div className="flex items-center space-x-2 col-span-3">
                <Checkbox id="to_ids" name="to_ids" defaultChecked />
                <label
                  htmlFor="to_ids"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  For Intrusion Detection System
                </label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Attribute"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
