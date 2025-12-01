"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function createAttribute(eventId: string, formData: FormData) {
  const category = formData.get("category") as string
  const type = formData.get("type") as string
  const value = formData.get("value") as string
  const comment = formData.get("comment") as string
  const to_ids = formData.get("to_ids") === "on"

  if (!category || !type || !value) {
    throw new Error("Category, Type and Value are required")
  }

  const attributeData = {
    event_id: eventId,
    category,
    type,
    value,
    comment,
    to_ids,
  }

  try {
    await mispClient.addAttribute(eventId, attributeData)
    revalidatePath(`/events/${eventId}`)
    return { success: true }
  } catch (error) {
    console.error("Failed to create attribute", error)
    return { success: false, error: "Failed to create attribute" }
  }
}

export async function editEvent(eventId: string, formData: FormData) {
  const info = formData.get("info") as string
  const date = formData.get("date") as string
  const distribution = formData.get("distribution") as string
  const threat_level_id = formData.get("threat_level_id") as string
  const analysis = formData.get("analysis") as string

  const eventData = {
    info,
    date,
    distribution,
    threat_level_id,
    analysis,
  }

  try {
    await mispClient.editEvent(eventId, eventData)
    revalidatePath(`/events/${eventId}`)
    return { success: true }
  } catch (error) {
    console.error("Failed to edit event", error)
    return { success: false, error: "Failed to edit event" }
  }
}

export async function addAnalystNote(eventId: string, eventUuid: string, note: string) {
    try {
        await mispClient.addAnalystData("note", eventUuid, "event", { data: note })
        revalidatePath(`/events/${eventId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to add analyst note", error)
        return { success: false, error: "Failed to add note" }
    }
}

export async function addAnalystOpinion(eventId: string, eventUuid: string, opinion: number, comment: string) {
    try {
        await mispClient.addAnalystData("opinion", eventUuid, "event", { opinion, comment })
        revalidatePath(`/events/${eventId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to add analyst opinion", error)
        return { success: false, error: "Failed to add opinion" }
    }
}

export async function publishEvent(eventId: string) {
    try {
        await mispClient.publishEvent(eventId)
        revalidatePath(`/events/${eventId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to publish event", error)
        return { success: false, error: "Failed to publish event" }
    }
}

export async function deleteEvent(eventId: string) {
    try {
        await mispClient.deleteEvent(eventId)
        revalidatePath("/events")
        return { success: true }
    } catch (error) {
        console.error("Failed to delete event", error)
        return { success: false, error: "Failed to delete event" }
    }
}

export async function deleteAttribute(eventId: string, attributeId: string) {
    try {
        await mispClient.deleteAttribute(attributeId)
        revalidatePath(`/events/${eventId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to delete attribute", error)
        return { success: false, error: "Failed to delete attribute" }
    }
}
