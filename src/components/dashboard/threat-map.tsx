"use client"

import React from "react"
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps"
import { scaleLinear } from "d3-scale"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

interface ThreatMapProps {
  data: { country: string; value: number }[] // country is ISO 3 code or name
}

export function ThreatMap({ data }: ThreatMapProps) {
  const colorScale = scaleLinear<string>()
    .domain([0, Math.max(...data.map(d => d.value), 10)])
    .range(["#ffedea", "#ff5233"])

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-7">
      <CardHeader>
        <CardTitle>Threat Origins</CardTitle>
        <CardDescription>
          Geographic distribution of threat sources based on IP attributes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full rounded-md border bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
            <ComposableMap projectionConfig={{ scale: 140 }}>
                <ZoomableGroup>
                <Geographies geography={geoUrl}>
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {({ geographies }: { geographies: any[] }) =>
                    geographies.map((geo) => {
                        const d = data.find((s) => s.country === geo.properties.name || s.country === geo.id)
                        return (
                        <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill={d ? colorScale(d.value) : "#D6D6DA"}
                            stroke="#FFFFFF"
                            strokeWidth={0.5}
                            style={{
                                default: { outline: "none" },
                                hover: { fill: "#F53", outline: "none" },
                                pressed: { outline: "none" },
                            }}
                        />
                        )
                    })
                    }
                </Geographies>
                </ZoomableGroup>
            </ComposableMap>
        </div>
      </CardContent>
    </Card>
  )
}
