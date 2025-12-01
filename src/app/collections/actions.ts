'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteCollection(id: string) {
  try {
    await mispClient.deleteCollection(id)
    revalidatePath("/collections")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete collection:", error)
    return { success: false, error: "Failed to delete collection" }
  }
}
