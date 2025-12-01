'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function toggleTaxonomy(id: string, enabled: boolean) {
    try {
        if (enabled) {
            await mispClient.enableTaxonomy(id)
        } else {
            await mispClient.disableTaxonomy(id)
        }
        revalidatePath('/taxonomies')
        return { success: true }
    } catch (error) {
        console.error("Failed to toggle taxonomy:", error)
        return { success: false, error: "Failed to toggle taxonomy" }
    }
}
