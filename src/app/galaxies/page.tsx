import { mispClient } from "@/lib/api-client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GalaxyCardActions } from "./galaxy-card-actions"

import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function GalaxiesPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getGalaxies() as any
  const galaxies = Array.isArray(data) ? data : (data.Galaxy || [])

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Galaxies" 
        description="Galaxies in MISP are a method used to express a large object called cluster that can be attached to MISP events or attributes."
        externalDocs="https://www.circl.lu/doc/misp/galaxy/"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {galaxies.map((item: any) => {
          const galaxy = item.Galaxy || item
          return (
          <Card key={galaxy.id} className="flex flex-col relative">
            <div className="absolute top-4 right-4 z-10">
                <GalaxyCardActions galaxyId={galaxy.id} />
            </div>
            <CardHeader>
              <CardTitle className="pr-8">{galaxy.name}</CardTitle>
              <CardDescription className="line-clamp-3">{galaxy.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                 <Badge variant="secondary">{galaxy.type}</Badge>
                 <Badge variant="outline">{galaxy.namespace}</Badge>
              </div>
              <Button asChild variant="outline" className="w-full">
                  <Link href={`/galaxies/${galaxy.id}`}>View Clusters</Link>
              </Button>
            </CardContent>
          </Card>
        )})}
      </div>
    </div>
  )
}
