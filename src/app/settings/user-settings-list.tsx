"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { setUserSetting, deleteUserSetting } from "./actions"
import { useState } from "react"
import { toast } from "sonner"
import { Trash2 } from "lucide-react"

interface UserSetting {
    id: string;
    setting: string;
    value: string;
    user_id: string;
    timestamp: string;
    [key: string]: unknown;
}

export function UserSettingsList({ settings, userId }: { settings: UserSetting[], userId: string }) {
    const [name, setName] = useState("")
    const [value, setValue] = useState("")
    const [isCreating, setIsCreating] = useState(false)

    const handleCreate = async () => {
        if (!name || !value) return
        setIsCreating(true)
        try {
            const result = await setUserSetting(userId, name, value)
            if (result.success) {
                setName("")
                setValue("")
                toast.success("Setting saved")
            } else {
                toast.error(result.error)
            }
        } catch {
            toast.error("Failed to save setting")
        } finally {
            setIsCreating(false)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await deleteUserSetting(id)
            toast.success("Setting deleted")
        } catch {
            toast.error("Failed to delete setting")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-end gap-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="setting-name">Setting Name</Label>
                    <Input 
                        type="text" 
                        id="setting-name" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        placeholder="e.g. dashboard_theme"
                    />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="setting-value">Value</Label>
                    <Input 
                        type="text" 
                        id="setting-value" 
                        value={value} 
                        onChange={(e) => setValue(e.target.value)} 
                        placeholder="e.g. dark"
                    />
                </div>
                <Button onClick={handleCreate} disabled={isCreating || !name || !value}>
                    {isCreating ? "Saving..." : "Save Setting"}
                </Button>
            </div>

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Setting</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead className="w-[100px]">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {settings.map((s) => (
                            <TableRow key={s.id}>
                                <TableCell>{s.id}</TableCell>
                                <TableCell className="font-medium">{s.setting}</TableCell>
                                <TableCell>
                                    {typeof s.value === 'object' ? JSON.stringify(s.value) : s.value}
                                </TableCell>
                                <TableCell>{new Date(parseInt(s.timestamp) * 1000).toLocaleString()}</TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)}>
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {settings.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">No user settings found</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
