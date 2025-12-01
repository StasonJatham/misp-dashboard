'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function toggleWarninglist(id: string) {
    try {
        await mispClient.toggleWarninglist(id)
        revalidatePath('/warninglists')
        return { success: true }
    } catch (error) {
        console.error("Failed to toggle warninglist:", error)
        return { success: false, error: "Failed to toggle warninglist" }
    }
}

export async function addWarninglist(data: any) {
    try {
        await mispClient.addWarninglist(data)
        revalidatePath('/warninglists')
        return { success: true }
    } catch (error) {
        console.error("Failed to add warninglist:", error)
        return { success: false, error: "Failed to add warninglist" }
    }
}

export async function editWarninglist(id: string, data: any) {
    try {
        await mispClient.editWarninglist(id, data)
        revalidatePath('/warninglists')
        return { success: true }
    } catch (error) {
        console.error("Failed to edit warninglist:", error)
        return { success: false, error: "Failed to edit warninglist" }
    }
}

export async function deleteWarninglist(id: string) {
    try {
        await mispClient.deleteWarninglist(id)
        revalidatePath('/warninglists')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete warninglist:", error)
        return { success: false, error: "Failed to delete warninglist" }
    }
}
