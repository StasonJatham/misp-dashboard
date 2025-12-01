"use client"

import { useState } from "react"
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
import { Checkbox } from "@/components/ui/checkbox"
import { createAuthKey } from "./actions"
import { Copy, Check } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface CreateAuthKeyDialogProps {
  onAuthKeyCreated: () => void
}

export function CreateAuthKeyDialog({ onAuthKeyCreated }: CreateAuthKeyDialogProps) {
  const [open, setOpen] = useState(false)
  const [comment, setComment] = useState("")
  const [readOnly, setReadOnly] = useState(false)
  const [expiration, setExpiration] = useState("")
  const [loading, setLoading] = useState(false)
  const [createdKey, setCreatedKey] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await createAuthKey(comment, readOnly, expiration || undefined)
      
      if (result.success && result.key) {
        setCreatedKey(result.key)
        onAuthKeyCreated()
      } else {
        console.error("Failed to create auth key", result.error)
      }
    } catch (error) {
      console.error("Failed to create auth key", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (createdKey) {
      navigator.clipboard.writeText(createdKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleClose = () => {
    setOpen(false)
    setCreatedKey(null)
    setComment("")
    setReadOnly(false)
    setExpiration("")
    setCopied(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create Auth Key</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Auth Key</DialogTitle>
          <DialogDescription>
            Create a new API key for accessing MISP.
          </DialogDescription>
        </DialogHeader>
        
        {!createdKey ? (
          <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="comment" className="text-right">
                Comment
              </Label>
              <Input
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="col-span-3"
                placeholder="e.g. CI/CD Pipeline"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="expiration" className="text-right">
                Expiration
              </Label>
              <Input
                id="expiration"
                type="date"
                value={expiration}
                onChange={(e) => setExpiration(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="readonly" className="text-right">
                Read Only
              </Label>
              <div className="flex items-center space-x-2 col-span-3">
                <Checkbox 
                  id="readonly" 
                  checked={readOnly}
                  onCheckedChange={(checked) => setReadOnly(!!checked)}
                />
                <label
                  htmlFor="readonly"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Read only access
                </label>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Key"}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-4 space-y-4">
            <Alert>
              <AlertTitle>Auth Key Created</AlertTitle>
              <AlertDescription>
                Please copy your auth key now. You will not be able to see it again.
              </AlertDescription>
            </Alert>
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="link" className="sr-only">
                  Link
                </Label>
                <Input
                  id="link"
                  defaultValue={createdKey}
                  readOnly
                  className="font-mono text-sm"
                />
              </div>
              <Button type="button" size="sm" className="px-3" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <DialogFooter>
              <Button type="button" onClick={handleClose}>
                Close
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

