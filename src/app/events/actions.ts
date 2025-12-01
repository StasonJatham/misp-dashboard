'use server'

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function createEvent(formData: FormData) {
  try {
    const info = formData.get("info") as string
    const date = formData.get("date") as string
    const distribution = formData.get("distribution") as string
    const threat_level_id = formData.get("threat_level_id") as string
    const analysis = formData.get("analysis") as string

    if (!info) {
      throw new Error("Info is required")
    }

    const eventData = {
      info,
      date,
      distribution,
      threat_level_id,
      analysis,
    }

    await mispClient.addEvent(eventData)
    revalidatePath("/events")
    return { success: true }
  } catch (error) {
    console.error("Failed to create event:", error)
    return { success: false, error: "Failed to create event" }
  }
}

export async function deleteEvent(id: string) {
  try {
    await mispClient.deleteEvent(id)
    revalidatePath("/events")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete event:", error)
    return { success: false, error: "Failed to delete event" }
  }
}

export async function publishEvent(id: string) {
  try {
    await mispClient.publishEvent(id)
    revalidatePath("/events")
    return { success: true }
  } catch (error) {
    console.error("Failed to publish event:", error)
    return { success: false, error: "Failed to publish event" }
  }
}
