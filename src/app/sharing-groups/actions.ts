/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteSharingGroup(id: string) {
  try {
    await mispClient.deleteSharingGroup(id)
    revalidatePath("/sharing-groups")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete sharing group:", error)
    return { success: false, error: "Failed to delete sharing group" }
  }
}

export async function addSharingGroup(data: any) {
  try {
    await mispClient.addSharingGroup(data)
    revalidatePath("/sharing-groups")
    return { success: true }
  } catch (error) {
    console.error("Failed to add sharing group:", error)
    return { success: false, error: "Failed to add sharing group" }
  }
}
