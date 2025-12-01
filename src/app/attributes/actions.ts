'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteAttribute(attributeId: string) {
  try {
    await mispClient.deleteAttribute(attributeId)
    revalidatePath('/attributes')
    return { success: true }
  } catch (error) {
    console.error("Failed to delete attribute:", error)
    return { success: false, error: "Failed to delete attribute" }
  }
}
