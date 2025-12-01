import { mispClient } from "@/lib/api-client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default async function GalaxyClustersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getGalaxyClusters(id) as any
  const rawClusters = Array.isArray(data) ? data : (data.GalaxyCluster || [])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const clusters = rawClusters.map((item: any) => item.GalaxyCluster || item)

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" asChild>
            <Link href="/galaxies"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-3xl font-bold">Galaxy Clusters</h1>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {clusters.map((cluster: any) => (
          <Card key={cluster.id}>
            <CardHeader>
              <CardTitle className="text-lg break-words">{cluster.value}</CardTitle>
              <CardDescription className="line-clamp-3 break-words">{cluster.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                 <Badge variant="outline">{cluster.source}</Badge>
                 {cluster.tag_name && <Badge variant="secondary">{cluster.tag_name}</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
        {clusters.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-10">
                No clusters found for this galaxy.
            </div>
        )}
      </div>
    </div>
  )
}
