import { MispClient } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Database, Box, Activity } from "lucide-react";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";

  if (!query) {
    return <div className="p-4">Please enter a search query.</div>;
  }

  const misp = new MispClient();
  
  // Parallel fetch for Events, Attributes, Objects, and Galaxies
  const [eventsResponse, attributesResponse, objectsResponse, galaxiesResponse] = await Promise.allSettled([
    misp.searchEvents({
      searchall: query, // Use searchall for broader event search
      limit: 20,
      returnFormat: "json"
    }),
    misp.getAttributes({
      value: [query, `%${query}%`], // Try both exact and wildcard
      limit: 50,
      returnFormat: "json",
    }),
    misp.getObjects({
      quickFilter: query, // Use quickFilter for objects
      limit: 20,
      returnFormat: "json"
    }),
    misp.getGalaxies()
  ]);

  // Process Events
  let events: any[] = [];
  let eventsError = null;
  if (eventsResponse.status === 'fulfilled') {
      const data = eventsResponse.value as any;
      events = data.response || data || [];
  } else {
      console.error("Search events error:", eventsResponse.reason);
      eventsError = "Failed to search events.";
  }

  // Process Attributes
  let attributes: any[] = [];
  let attributesError = null;
  if (attributesResponse.status === 'fulfilled') {
      const data = attributesResponse.value as any;
      attributes = data.Attribute || data.response?.Attribute || [];
  } else {
      console.error("Search attributes error:", attributesResponse.reason);
      attributesError = "Failed to search attributes.";
  }

  // Process Objects
  let objects: any[] = [];
  let objectsError = null;
  if (objectsResponse.status === 'fulfilled') {
      const data = objectsResponse.value as any;
      const rawObjects = data.response || data || [];
      
      // Handle different response structures
      let objectList = [];
      if (Array.isArray(rawObjects)) {
          objectList = rawObjects;
      } else if ((rawObjects as any).Object) {
          objectList = (rawObjects as any).Object;
      }

      // Unwrap objects if they are wrapped in { Object: ... }
      objects = objectList.map((item: any) => item.Object || item);
  } else {
      console.error("Search objects error:", objectsResponse.reason);
      objectsError = "Failed to search objects.";
  }

  // Process Galaxies (Client-side filtering of cached list)
  let galaxies: any[] = [];
  if (galaxiesResponse.status === 'fulfilled') {
      const data = galaxiesResponse.value as any;
      const allGalaxies = Array.isArray(data) ? data : (data.Galaxy || []);
      galaxies = allGalaxies.filter((g: any) => 
          (g.name && g.name.toLowerCase().includes(query.toLowerCase())) || 
          (g.description && g.description.toLowerCase().includes(query.toLowerCase()))
      );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Search Results for &quot;{query}&quot;</h1>
      
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Results</TabsTrigger>
          <TabsTrigger value="events">Events ({events.length})</TabsTrigger>
          <TabsTrigger value="attributes">Attributes ({attributes.length})</TabsTrigger>
          <TabsTrigger value="objects">Objects ({objects.length})</TabsTrigger>
          <TabsTrigger value="galaxies">Galaxies ({galaxies.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-8">
            {/* Events Section */}
            <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5" /> Events
                </h2>
                {eventsError && <p className="text-destructive">{eventsError}</p>}
                {events.length === 0 && !eventsError ? (
                    <p className="text-muted-foreground">No events found.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {events.slice(0, 6).map((event: any) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
                {events.length > 6 && (
                    <p className="mt-2 text-sm text-muted-foreground">Showing top 6 events. Switch to Events tab for more.</p>
                )}
            </section>

            {/* Attributes Section */}
            <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Database className="h-5 w-5" /> Attributes
                </h2>
                {attributesError && <p className="text-destructive">{attributesError}</p>}
                {attributes.length === 0 && !attributesError ? (
                    <p className="text-muted-foreground">No attributes found.</p>
                ) : (
                    <div className="grid gap-4">
                        {attributes.slice(0, 10).map((attr: any) => (
                            <AttributeCard key={attr.id} attr={attr} />
                        ))}
                    </div>
                )}
            </section>

            {/* Objects Section */}
            <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Box className="h-5 w-5" /> Objects
                </h2>
                {objectsError && <p className="text-destructive">{objectsError}</p>}
                {objects.length === 0 && !objectsError ? (
                    <p className="text-muted-foreground">No objects found.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {objects.slice(0, 6).map((obj: any) => (
                            <ObjectCard key={obj.id} obj={obj} />
                        ))}
                    </div>
                )}
            </section>

            {/* Galaxies Section */}
            <section>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Activity className="h-5 w-5" /> Galaxies
                </h2>
                {galaxies.length === 0 ? (
                    <p className="text-muted-foreground">No galaxies found.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {galaxies.slice(0, 6).map((galaxy: any) => (
                            <GalaxyCard key={galaxy.id} galaxy={galaxy} />
                        ))}
                    </div>
                )}
            </section>
        </TabsContent>

        <TabsContent value="events">
            <div className="grid gap-4 md:grid-cols-2">
                {events.map((event: any) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </TabsContent>

        <TabsContent value="attributes">
            <div className="grid gap-4">
                {attributes.map((attr: any) => (
                    <AttributeCard key={attr.id} attr={attr} />
                ))}
            </div>
        </TabsContent>

        <TabsContent value="objects">
            <div className="grid gap-4 md:grid-cols-2">
                {objects.map((obj: any) => (
                    <ObjectCard key={obj.id} obj={obj} />
                ))}
            </div>
        </TabsContent>

        <TabsContent value="galaxies">
            <div className="grid gap-4 md:grid-cols-2">
                {galaxies.map((galaxy: any) => (
                    <GalaxyCard key={galaxy.id} galaxy={galaxy} />
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EventCard({ event }: { event: any }) {
    // Handle nested Event object if present
    const e = event.Event || event;
    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-medium line-clamp-1">
                        <Link href={`/events/${e.id}`} className="text-primary hover:underline">
                            {e.info}
                        </Link>
                    </CardTitle>
                    <Badge>{e.analysis === '0' ? 'Initial' : e.analysis === '1' ? 'Ongoing' : 'Completed'}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-muted-foreground space-y-1">
                    <p>ID: {e.id}</p>
                    <p>Date: {e.date}</p>
                    <p>Threat Level: {e.threat_level_id}</p>
                    <p>Org: {e.Orgc?.name || 'N/A'}</p>
                </div>
            </CardContent>
        </Card>
    )
}

function AttributeCard({ attr }: { attr: any }) {
    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-mono break-all">
                        {attr.value}
                    </CardTitle>
                    <Badge variant="outline">{attr.type}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex gap-4 flex-wrap">
                        <span>Category: <span className="font-medium text-foreground">{attr.category}</span></span>
                        <span>Event ID: <Link href={`/events/${attr.event_id}`} className="text-primary hover:underline font-medium">{attr.event_id}</Link></span>
                    </div>
                    {attr.comment && <p>Comment: {attr.comment}</p>}
                    <p className="text-xs pt-2">Last Updated: {new Date(attr.timestamp * 1000).toLocaleString()}</p>
                </div>
            </CardContent>
        </Card>
    )
}

function ObjectCard({ obj }: { obj: any }) {
    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-medium">
                        {obj.name}
                    </CardTitle>
                    <Badge variant="secondary">{obj['meta-category']}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-muted-foreground space-y-1">
                    <p>ID: {obj.id}</p>
                    <p>Description: {obj.description}</p>
                    <p>Event ID: <Link href={`/events/${obj.event_id}`} className="text-primary hover:underline font-medium">{obj.event_id}</Link></p>
                    <p className="text-xs pt-2">Last Updated: {new Date(obj.timestamp * 1000).toLocaleString()}</p>
                </div>
            </CardContent>
        </Card>
    )
}

function GalaxyCard({ galaxy }: { galaxy: any }) {
    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-medium">
                        <Link href={`/galaxies/${galaxy.id}`} className="text-primary hover:underline">
                            {galaxy.name}
                        </Link>
                    </CardTitle>
                    <Badge variant="outline">{galaxy.type}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-muted-foreground space-y-1">
                    <p className="line-clamp-2">{galaxy.description}</p>
                    <p className="text-xs pt-2">Namespace: {galaxy.namespace}</p>
                </div>
            </CardContent>
        </Card>
    )
}
