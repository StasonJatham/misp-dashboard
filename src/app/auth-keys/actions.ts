/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { mispClient } from "@/lib/api-client"
import { revalidatePath } from "next/cache"

export async function createAuthKey(comment: string, readOnly: boolean, expiration?: string) {
  try {
    // We need a user ID. For now, we'll try "me" or fetch the current user.
    // Since this runs on the server, we can use mispClient to get "whoami" if needed.
    // But let's try passing "me" first as we discussed, or if that fails, we need to find the user ID.
    // Actually, let's fetch the user first to be safe.
    
    // Wait, mispClient.whoami() returns the user info.
    const userResponse = await mispClient.whoami() as any
    const userId = userResponse.User?.id || userResponse.id
    
    if (!userId) {
      return { success: false, error: "Could not determine user ID" }
    }

    const response = await mispClient.addAuthKey(userId, comment, readOnly, expiration || null) as any
    
    if (response && response.AuthKey && response.AuthKey.authkey) {
      revalidatePath("/auth-keys")
      return { success: true, key: response.AuthKey.authkey }
    } else {
      return { success: false, error: "Invalid response from MISP" }
    }
  } catch (error) {
    console.error("Failed to create auth key", error)
    return { success: false, error: "Failed to create auth key" }
  }
}

export async function deleteAuthKey(id: string) {
  try {
    await mispClient.deleteAuthKey(id)
    revalidatePath("/auth-keys")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete auth key", error)
    return { success: false, error: "Failed to delete auth key" }
  }
}
