/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function addUser(data: any) {
    try {
        await mispClient.addUser(data)
        revalidatePath('/users')
        return { success: true }
    } catch (error) {
        console.error("Failed to add user:", error)
        return { success: false, error: "Failed to add user" }
    }
}

export async function deleteUser(userId: string) {
    try {
        await mispClient.deleteUser(userId)
        revalidatePath('/users')
        return { success: true }
    } catch (error) {
        console.error("Failed to delete user:", error)
        return { success: false, error: "Failed to delete user" }
    }
}
