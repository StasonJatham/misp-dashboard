import { mispClient } from "@/lib/api-client"
import { AuthKeysTable } from "./auth-keys-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function AuthKeysPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any[] = []
  try {
    const response = await mispClient.getAuthKeys()
    // The API might return an array directly or wrapped in an object.
    // Assuming it returns an array of objects based on typical MISP API.
    // If it's wrapped, we might need to adjust.
    // Let's assume response is the array for now, or check if it has a property.
    // Usually MISP returns { "AuthKey": { ... } } or [ { "AuthKey": { ... } } ]
    // But our client might be normalizing it?
    // Let's assume the client returns the raw response.
    
    // If the response is an array of objects where each object has an AuthKey property:
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data = Array.isArray(response) ? response.map((item: any) => item.AuthKey || item) : []
  } catch (error) {
    console.error("Failed to fetch auth keys", error)
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Auth Keys" 
        description="AuthKeys are used to authenticate MISP API requests. AuthKeys can be set to read-only, a single user can have multiple auth keys."
        externalDocs="https://www.circl.lu/doc/misp/automation/#automation-key"
      />
      <AuthKeysTable data={data} />
    </div>
  )
}
