'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function addObjectTemplate(data: any) {
    try {
        await mispClient.addObjectTemplate(data)
        revalidatePath('/object-templates')
        return { success: true }
    } catch (error) {
        console.error("Failed to add object template:", error)
        return { success: false, error: "Failed to add object template" }
    }
}

export async function editObjectTemplate(id: string, data: any) {
    try {
        await mispClient.editObjectTemplate(id, data)
        revalidatePath('/object-templates')
        return { success: true }
    } catch (error) {
        console.error("Failed to edit object template:", error)
        return { success: false, error: "Failed to edit object template" }
    }
}

export async function deleteObjectTemplate(id: string) {
    try {
        await mispClient.deleteObjectTemplate(id)
        revalidatePath('/object-templates')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete object template:", error)
        return { success: false, error: "Failed to delete object template" }
    }
}
