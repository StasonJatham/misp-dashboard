'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteGalaxy(galaxyId: string) {
  try {
    await mispClient.deleteGalaxy(galaxyId)
    revalidatePath('/galaxies')
    return { success: true }
  } catch (error) {
    console.error("Failed to delete galaxy:", error)
    return { success: false, error: "Failed to delete galaxy" }
  }
}
