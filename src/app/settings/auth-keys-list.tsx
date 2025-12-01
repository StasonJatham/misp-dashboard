"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { createAuthKey, removeAuthKey } from "./actions"
import { useState } from "react"
import { toast } from "sonner"
import { Trash2 } from "lucide-react"

interface AuthKey {
    id: string;
    authkey_start: string;
    authkey_end: string;
    comment: string;
    expiration: string | null;
    [key: string]: unknown;
}

export function AuthKeysList({ keys, userId }: { keys: AuthKey[], userId: string }) {
    const [comment, setComment] = useState("")
    const [isCreating, setIsCreating] = useState(false)
    const [newKey, setNewKey] = useState<string | null>(null)

    const handleCreate = async () => {
        if (!comment) return
        setIsCreating(true)
        try {
            const result = await createAuthKey(userId, comment)
            if (result.success) {
                setNewKey(result.key)
                setComment("")
                toast.success("Auth key created")
            } else {
                toast.error(result.error)
            }
        } catch {
            toast.error("Failed to create key")
        } finally {
            setIsCreating(false)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await removeAuthKey(id)
            toast.success("Auth key deleted")
        } catch {
            toast.error("Failed to delete key")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-end gap-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="comment">New Key Comment</Label>
                    <Input 
                        type="text" 
                        id="comment" 
                        value={comment} 
                        onChange={(e) => setComment(e.target.value)} 
                        placeholder="e.g. API Script"
                    />
                </div>
                <Button onClick={handleCreate} disabled={isCreating || !comment}>
                    {isCreating ? "Creating..." : "Create Key"}
                </Button>
            </div>

            {newKey && (
                <div className="p-4 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900 rounded-md">
                    <p className="font-bold text-yellow-800 dark:text-yellow-200">New API Key Generated:</p>
                    <code className="block mt-2 p-2 bg-white dark:bg-black rounded border">{newKey}</code>
                    <p className="text-sm mt-2 text-yellow-700 dark:text-yellow-300">Please copy this key now. It will not be shown again.</p>
                </div>
            )}

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Auth Key</TableHead>
                            <TableHead>Comment</TableHead>
                            <TableHead>Expiration</TableHead>
                            <TableHead className="w-[100px]">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {keys.map((key) => (
                            <TableRow key={key.id}>
                                <TableCell>{key.id}</TableCell>
                                <TableCell className="font-mono">{key.authkey_start}******{key.authkey_end}</TableCell>
                                <TableCell>{key.comment}</TableCell>
                                <TableCell>{key.expiration || "Never"}</TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" onClick={() => handleDelete(key.id)}>
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {keys.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">No auth keys found</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
