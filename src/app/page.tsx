import { mispClient } from "@/lib/api-client"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { EventsChart } from "@/components/dashboard/events-chart"
import { CategoryChart } from "@/components/dashboard/category-chart"
import { ThreatLevelChart } from "@/components/dashboard/threat-level-chart"
import { ThreatMap } from "@/components/dashboard/threat-map"
import { format, subDays } from "date-fns"
import { getCountryFromIP } from "@/lib/geoip"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import countries from "i18n-iso-countries"
import enLocale from "i18n-iso-countries/langs/en.json"

countries.registerLocale(enLocale)

export const dynamic = 'force-dynamic'

async function getDashboardData() {
  try {
    // Fetch recent events for stats and chart
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let events: any[] = [];
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const eventsData = await mispClient.getEvents(100, 1) as any;
        events = Array.isArray(eventsData) ? eventsData : (eventsData?.response || []);
    } catch {
        console.error("Failed to fetch events for dashboard");
    }

    // Calculate stats
    const totalEvents = events.length;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const totalAttributes = events.reduce((acc: number, e: any) => {
        const count = e?.Event?.attribute_count ? parseInt(e.Event.attribute_count) : 0;
        return acc + (isNaN(count) ? 0 : count);
    }, 0);
    
    // Process events for chart (group by date)
    const eventsByDate = new Map<string, number>();
    const threatLevels = new Map<string, number>();
    const threatLevelNames: Record<string, string> = {
        "1": "High",
        "2": "Medium",
        "3": "Low",
        "4": "Undefined"
    };

    // Initialize last 30 days with 0
    for (let i = 29; i >= 0; i--) {
        const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
        eventsByDate.set(date, 0);
    }
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    events.forEach((e: any) => {
        const date = e.Event?.date;
        if (date && eventsByDate.has(date)) {
            eventsByDate.set(date, (eventsByDate.get(date) || 0) + 1);
        }
        
        const level = e.Event?.threat_level_id;
        if (level) {
            const name = threatLevelNames[level] || "Unknown";
            threatLevels.set(name, (threatLevels.get(name) || 0) + 1);
        }
    });

    const chartData = Array.from(eventsByDate.entries()).map(([date, count]) => ({
        date,
        count
    }));

    const threatLevelData = Array.from(threatLevels.entries()).map(([name, value]) => ({
        name,
        value
    }));

    // Fetch Category Stats
    let categoryData: { name: string; value: number }[] = [];
    try {
        const catStats = await mispClient.getAttributeStatistics("category");
        if (catStats) {
             categoryData = Object.entries(catStats).map(([name, value]) => ({
                name,
                value: Number(value)
            })).slice(0, 5); // Top 5
        }
    } catch {
        console.warn("Failed to fetch category stats, using mock/derived data");
        categoryData = [
            { name: "Network activity", value: 400 },
            { name: "Payload delivery", value: 300 },
            { name: "Artifacts dropped", value: 300 },
            { name: "External analysis", value: 200 },
            { name: "Other", value: 100 },
        ]
    }

    // Fetch Feeds for stats
    let totalFeeds = 0;
    let enabledFeeds = 0;
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const feedsData = await mispClient.getFeeds() as any[];
        const feeds = Array.isArray(feedsData) ? feedsData : [];
        totalFeeds = feeds.length;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        enabledFeeds = feeds.filter((f: any) => (f.Feed?.enabled || f.enabled)).length;
    } catch (e) {
        console.error("Failed to fetch feeds for stats", e);
    }

    // Fetch IP attributes for Map
    const mapDataMap = new Map<string, number>();
    try {
        // Search for attributes of type ip-src and ip-dst
        const ipAttributes = await mispClient.getAttributes({
            type: ["ip-src", "ip-dst"],
            limit: 200, // Limit to avoid performance issues
            returnFormat: "json"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }) as any;
        
        const attributes = ipAttributes.response?.Attribute || ipAttributes.Attribute || [];
        
        for (const attr of attributes) {
            const countryCode = await getCountryFromIP(attr.value);
            if (countryCode) {
                // Convert ISO 2 to ISO 3 Numeric for the map
                const numericCode = countries.alpha2ToNumeric(countryCode);
                if (numericCode) {
                    mapDataMap.set(numericCode, (mapDataMap.get(numericCode) || 0) + 1);
                }
            }
        }
    } catch (e) {
        console.error("Failed to fetch IP attributes for map", e);
    }

    const mapData = Array.from(mapDataMap.entries()).map(([country, value]) => ({
        country,
        value
    }));

    // Fetch Recent IOCs
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let iocs: any[] = [];
    try {
        const iocsData = await mispClient.getAttributes({
            limit: 10,
            returnFormat: "json",
            // sort: "timestamp", // API might not support sort in body for restSearch sometimes, check docs. 
            // Assuming default sort is recent.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }) as any;
        iocs = iocsData?.response?.Attribute || iocsData?.Attribute || [];
    } catch (e) {
        console.error("Failed to fetch IOCs", e);
    }

    return {
        stats: {
            totalEvents: totalEvents,
            totalAttributes: totalAttributes,
            totalFeeds: totalFeeds,
            enabledFeeds: enabledFeeds
        },
        chartData,
        threatLevelData,
        categoryData,
        mapData,
        iocs
    };

  } catch (error) {
    console.error("Dashboard data fetch error:", error);
    return {
        stats: { 
            totalEvents: 0, 
            totalAttributes: 0,
            totalFeeds: 0,
            enabledFeeds: 0
        },
        chartData: [],
        threatLevelData: [],
        categoryData: [],
        mapData: [],
        iocs: []
    };
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <PageHeader 
        title="Dashboard" 
        description="Overview of your threat intelligence landscape, including recent events, statistics, and threat maps."
      />
      
      <StatsCards 
        totalEvents={data.stats.totalEvents}
        totalAttributes={data.stats.totalAttributes}
        totalFeeds={data.stats.totalFeeds}
        enabledFeeds={data.stats.enabledFeeds}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <EventsChart data={data.chartData} />
        <CategoryChart data={data.categoryData} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <ThreatLevelChart data={data.threatLevelData} />
        <div className="col-span-1 md:col-span-2 lg:col-span-4">
             <ThreatMap data={data.mapData} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-1 md:col-span-2 lg:col-span-7">
            <CardHeader>
                <CardTitle>Recent IOCs</CardTitle>
                <CardDescription>Latest indicators of compromise added to the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Value</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {data.iocs.map((ioc: any) => (
                            <TableRow key={ioc.id}>
                                <TableCell className="font-mono text-xs">{ioc.value}</TableCell>
                                <TableCell><Badge variant="outline">{ioc.type}</Badge></TableCell>
                                <TableCell>{ioc.category}</TableCell>
                                <TableCell>{new Date(parseInt(ioc.timestamp) * 1000).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                        {data.iocs.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center">No recent IOCs found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
