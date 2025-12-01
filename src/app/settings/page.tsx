import { mispClient } from "@/lib/api-client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { AuthKeysList } from "./auth-keys-list"
import { UserSettingsList } from "./user-settings-list"

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  let version = "Unknown";
  let user = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let authKeys: any[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let userSettings: any[] = [];

  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const vData = await mispClient.getVersion() as any;
      version = vData.version || "Unknown";
  } catch (e) {
      console.error("Failed to fetch version", e);
  }

  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const uData = await mispClient.whoami() as any;
      user = uData.User || uData;
  } catch (e) {
      console.error("Failed to fetch user", e);
  }

  if (user) {
      try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const kData = await mispClient.getAuthKeys() as any;
          if (Array.isArray(kData)) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              authKeys = kData.map((k: any) => k.AuthKey || k);
          } else if (kData && Array.isArray(kData.AuthKey)) {
               authKeys = kData.AuthKey;
          }
      } catch (e) {
          console.error("Failed to fetch auth keys", e);
      }

      try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const sData = await mispClient.getUserSettings() as any;
          const rawSettings = sData || [];
          if (Array.isArray(rawSettings)) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              userSettings = rawSettings.map((s: any) => s.UserSetting || s);
          }
      } catch (e) {
          console.error("Failed to fetch user settings", e);
      }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      
      <div className="grid gap-6">
        <Card>
            <CardHeader>
                <CardTitle>System Information</CardTitle>
                <CardDescription>Details about the connected MISP instance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="version">MISP Version</Label>
                    <Input type="text" id="version" value={version} readOnly />
                </div>
            </CardContent>
        </Card>

        {user && (
            <>
                <Card>
                    <CardHeader>
                        <CardTitle>User Profile</CardTitle>
                        <CardDescription>Currently logged in user.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="email">Email</Label>
                            <Input type="email" id="email" value={user.email || ""} readOnly />
                        </div>
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="role">Role</Label>
                            <Input type="text" id="role" value={user.Role?.name || "Unknown"} readOnly />
                        </div>
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="org">Organisation</Label>
                            <Input type="text" id="org" value={user.Organisation?.name || "Unknown"} readOnly />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Auth Keys</CardTitle>
                        <CardDescription>Manage your API authentication keys.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AuthKeysList keys={authKeys} userId={user.id} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>User Settings</CardTitle>
                        <CardDescription>Manage your custom user settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <UserSettingsList settings={userSettings} userId={user.id} />
                    </CardContent>
                </Card>
            </>
        )}
      </div>
    </div>
  )
}
