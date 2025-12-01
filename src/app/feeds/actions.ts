/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function enableFeed(feedId: string) {
    await mispClient.enableFeed(feedId)
    revalidatePath('/feeds')
}

export async function disableFeed(feedId: string) {
    await mispClient.disableFeed(feedId)
    revalidatePath('/feeds')
}

export async function fetchFromFeed(feedId: string) {
    await mispClient.fetchFromFeed(feedId)
    // No revalidate needed immediately as it's async, but maybe good practice
}

export async function deleteFeed(feedId: string) {
    try {
        await mispClient.deleteFeed(feedId)
        revalidatePath('/feeds')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete feed:", error)
        return { success: false, error: "Failed to delete feed" }
    }
}

export async function addFeed(data: any) {
    try {
        await mispClient.addFeed(data)
        revalidatePath('/feeds')
        return { success: true }
    } catch (error) {
        console.error("Failed to add feed:", error)
        return { success: false, error: "Failed to add feed" }
    }
}

export async function toggleFeedCaching(feedId: string, enabled: boolean) {
    try {
        await mispClient.editFeed(feedId, { caching_enabled: enabled })
        revalidatePath('/feeds')
        return { success: true }
    } catch (error) {
        console.error("Failed to toggle feed caching:", error)
        return { success: false, error: "Failed to toggle feed caching" }
    }
}
