'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function enableNoticelist(id: string) {
  try {
    await mispClient.enableNoticelist(id)
    revalidatePath("/noticelists")
    return { success: true }
  } catch (error) {
    console.error("Failed to enable noticelist:", error)
    return { success: false, error: "Failed to enable noticelist" }
  }
}

export async function disableNoticelist(id: string) {
  try {
    await mispClient.disableNoticelist(id)
    revalidatePath("/noticelists")
    return { success: true }
  } catch (error) {
    console.error("Failed to disable noticelist:", error)
    return { success: false, error: "Failed to disable noticelist" }
  }
}

export async function deleteNoticelist(id: string) {
  try {
    await mispClient.deleteNoticelist(id)
    revalidatePath("/noticelists")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete noticelist:", error)
    return { success: false, error: "Failed to delete noticelist" }
  }
}

export async function addNoticelist(data: any) {
    try {
        await mispClient.addNoticelist(data)
        revalidatePath('/noticelists')
        return { success: true }
    } catch (error) {
        console.error("Failed to add noticelist:", error)
        return { success: false, error: "Failed to add noticelist" }
    }
}

export async function editNoticelist(id: string, data: any) {
    try {
        await mispClient.editNoticelist(id, data)
        revalidatePath('/noticelists')
        return { success: true }
    } catch (error) {
        console.error("Failed to edit noticelist:", error)
        return { success: false, error: "Failed to edit noticelist" }
    }
}
