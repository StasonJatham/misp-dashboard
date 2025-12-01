'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteEventReport(reportId: string) {
    try {
        await mispClient.deleteEventReport(reportId)
        revalidatePath('/event-reports')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete event report:", error)
        return { success: false, error: "Failed to delete event report" }
    }
}
