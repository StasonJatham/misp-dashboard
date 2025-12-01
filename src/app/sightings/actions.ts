'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteSighting(sightingId: string) {
  try {
    await mispClient.deleteSighting(sightingId)
    revalidatePath('/sightings')
    return { success: true }
  } catch (error) {
    console.error("Failed to delete sighting:", error)
    return { success: false, error: "Failed to delete sighting" }
  }
}
