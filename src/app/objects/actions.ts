'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteObject(objectId: string) {
  try {
    await mispClient.deleteObject(objectId)
    revalidatePath('/objects')
    return { success: true }
  } catch (error) {
    console.error("Failed to delete object:", error)
    return { success: false, error: "Failed to delete object" }
  }
}
