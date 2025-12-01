/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function addServer(data: any) {
    try {
        await mispClient.addServer(data)
        revalidatePath('/servers')
        return { success: true }
    } catch (error) {
        console.error("Failed to add server:", error)
        return { success: false, error: "Failed to add server" }
    }
}

export async function deleteServer(serverId: string) {
    try {
        await mispClient.deleteServer(serverId)
        revalidatePath('/servers')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete server:", error)
        return { success: false, error: "Failed to delete server" }
    }
}
