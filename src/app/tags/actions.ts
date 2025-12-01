/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteTag(tagId: string) {
    try {
        await mispClient.deleteTag(tagId)
        revalidatePath('/tags')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete tag:", error)
        return { success: false, error: "Failed to delete tag" }
    }
}

export async function addTag(data: any) {
    try {
        await mispClient.addTag(data)
        revalidatePath('/tags')
        return { success: true }
    } catch (error) {
        console.error("Failed to add tag:", error)
        return { success: false, error: "Failed to add tag" }
    }
}
