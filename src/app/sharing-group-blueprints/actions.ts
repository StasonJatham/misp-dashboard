'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteSharingGroupBlueprint(id: string) {
  try {
    await mispClient.deleteSharingGroupBlueprint(id)
    revalidatePath("/sharing-group-blueprints")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete sharing group blueprint:", error)
    return { success: false, error: "Failed to delete sharing group blueprint" }
  }
}
