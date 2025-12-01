/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function deleteOrganisation(id: string) {
  try {
    await mispClient.deleteOrganisation(id)
    revalidatePath("/organisations")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete organisation:", error)
    return { success: false, error: "Failed to delete organisation" }
  }
}

export async function addOrganisation(data: any) {
  try {
    await mispClient.addOrganisation(data)
    revalidatePath("/organisations")
    return { success: true }
  } catch (error) {
    console.error("Failed to add organisation:", error)
    return { success: false, error: "Failed to add organisation" }
  }
}
