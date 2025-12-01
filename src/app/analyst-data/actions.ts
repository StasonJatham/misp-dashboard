'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteAnalystData(type: "note" | "opinion" | "relationship", id: string) {
    try {
        await mispClient.deleteAnalystData(type, id)
        revalidatePath('/analyst-data')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete analyst data:", error)
        return { success: false, error: "Failed to delete analyst data" }
    }
}
