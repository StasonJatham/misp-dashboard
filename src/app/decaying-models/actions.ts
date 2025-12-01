'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteDecayingModel(id: string) {
  try {
    await mispClient.deleteDecayingModel(id)
    revalidatePath("/decaying-models")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete decaying model:", error)
    return { success: false, error: "Failed to delete decaying model" }
  }
}
