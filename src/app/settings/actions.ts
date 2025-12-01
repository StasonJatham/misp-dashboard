"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function createAuthKey(userId: string, comment: string) {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const result = await mispClient.addAuthKey(userId, comment, false, null) as any
        revalidatePath("/settings")
        return { success: true, key: result.AuthKey?.authkey }
    } catch (error) {
        console.error("Failed to create auth key", error)
        return { success: false, error: "Failed to create auth key" }
    }
}

export async function removeAuthKey(id: string) {
    try {
        await mispClient.deleteAuthKey(id)
        revalidatePath("/settings")
        return { success: true }
    } catch (e) {
        console.error("Failed to remove auth key", e)
        return { success: false, error: "Failed to remove auth key" }
    }
}

export async function setUserSetting(userId: string, name: string, value: string) {
    try {
        await mispClient.setUserSetting(userId, name, value)
        revalidatePath("/settings")
        return { success: true }
    } catch (e) {
        console.error("Failed to set user setting", e)
        return { success: false, error: "Failed to set user setting" }
    }
}

export async function deleteUserSetting(id: string) {
    try {
        await mispClient.deleteUserSetting(id)
        revalidatePath("/settings")
        return { success: true }
    } catch (e) {
        console.error("Failed to delete user setting", e)
        return { success: false, error: "Failed to delete user setting" }
    }
}
