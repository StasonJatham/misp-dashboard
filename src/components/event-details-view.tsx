"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { components } from "@/lib/schema"
import { format } from "date-fns"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { addAnalystNote, addAnalystOpinion, publishEvent, deleteEvent, deleteAttribute } from "@/app/events/[id]/actions"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2, ThumbsUp, ThumbsDown } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { CorrelationsView } from "@/components/events/correlations-view"
import { ShadowAttributesView } from "@/components/events/shadow-attributes-view"
import { EventReportsView } from "@/components/events/event-reports-view"
import { SightingsView } from "@/components/events/sightings-view"

type Event = components["schemas"]["ExtendedEvent"]
type Sighting = components["schemas"]["Sighting"]

function AnalystDataSection({ event }: { event: Event }) {
    const [note, setNote] = useState("")
    const [opinionComment, setOpinionComment] = useState("")
    const [isSubmittingNote, setIsSubmittingNote] = useState(false)
    const [isSubmittingOpinion, setIsSubmittingOpinion] = useState(false)

    const handleNoteSubmit = async () => {
        if (!note.trim()) return
        setIsSubmittingNote(true)
        try {
            const result = await addAnalystNote(event.id!, event.uuid!, note)
            if (result.success) {
                toast.success("Note added successfully")
                setNote("")
            } else {
                toast.error(result.error || "Failed to add note")
            }
        } catch {
            toast.error("An error occurred")
        } finally {
            setIsSubmittingNote(false)
        }
    }

    const handleOpinionSubmit = async (opinion: number) => {
        setIsSubmittingOpinion(true)
        try {
            const result = await addAnalystOpinion(event.id!, event.uuid!, opinion, opinionComment)
            if (result.success) {
                toast.success("Opinion added successfully")
                setOpinionComment("")
            } else {
                toast.error(result.error || "Failed to add opinion")
            }
        } catch {
            toast.error("An error occurred")
        } finally {
            setIsSubmittingOpinion(false)
        }
    }

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Analyst Notes</CardTitle>
                    <CardDescription>Add notes to this event.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Textarea 
                            placeholder="Enter your note here..." 
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                        <Button onClick={handleNoteSubmit} disabled={isSubmittingNote}>
                            {isSubmittingNote ? "Adding..." : "Add Note"}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Analyst Opinion</CardTitle>
                    <CardDescription>Rate this event.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Textarea 
                            placeholder="Optional comment..." 
                            value={opinionComment}
                            onChange={(e) => setOpinionComment(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <Button 
                                variant="outline" 
                                onClick={() => handleOpinionSubmit(100)} 
                                disabled={isSubmittingOpinion}
                                className="flex gap-2"
                            >
                                <ThumbsUp className="h-4 w-4" /> Strongly Agree
                            </Button>
                            <Button 
                                variant="outline" 
                                onClick={() => handleOpinionSubmit(50)} 
                                disabled={isSubmittingOpinion}
                                className="flex gap-2"
                            >
                                <ThumbsUp className="h-4 w-4" /> Agree
                            </Button>
                            <Button 
                                variant="outline" 
                                onClick={() => handleOpinionSubmit(0)} 
                                disabled={isSubmittingOpinion}
                                className="flex gap-2"
                            >
                                <ThumbsDown className="h-4 w-4" /> Disagree
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

import { CreateAttributeDialog } from "@/app/events/[id]/create-attribute-dialog"
import { EditEventDialog } from "@/app/events/[id]/edit-event-dialog"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function EventDetailsView({ event, sightings = [], attributeTypes }: { event: Event, sightings?: Sighting[], attributeTypes?: any }) {
  const router = useRouter()
  const [isPublishing, setIsPublishing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handlePublish = async () => {
    setIsPublishing(true)
    try {
        const result = await publishEvent(event.id!)
        if (result.success) {
            toast.success("Event published")
        } else {
            toast.error(result.error || "Failed to publish event")
        }
    } catch {
        toast.error("Failed to publish event")
    } finally {
        setIsPublishing(false)
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
        const result = await deleteEvent(event.id!)
        if (result.success) {
            toast.success("Event deleted")
            router.push("/events")
        } else {
            toast.error(result.error || "Failed to delete event")
            setIsDeleting(false)
        }
    } catch {
        toast.error("Failed to delete event")
        setIsDeleting(false)
    }
  }

  const handleDeleteAttribute = async (attrId: string) => {
      if (!confirm("Are you sure you want to delete this attribute?")) return
      try {
          const result = await deleteAttribute(event.id!, attrId)
          if (result.success) {
              toast.success("Attribute deleted")
          } else {
              toast.error(result.error || "Failed to delete attribute")
          }
      } catch {
          toast.error("Failed to delete attribute")
      }
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{event.info}</h1>
          <div className="flex flex-wrap items-center gap-2 mt-2 text-muted-foreground">
            <span>ID: {event.id}</span>
            <span>•</span>
            <span>{event.org_id}</span>
            <span>•</span>
            <span>{event.date}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
            {!event.published && (
                <Button variant="outline" onClick={handlePublish} disabled={isPublishing}>
                    {isPublishing ? "Publishing..." : "Publish Event"}
                </Button>
            )}
            
            <EditEventDialog event={event} />

            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="icon">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the event and all its attributes.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
                            {isDeleting ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <CreateAttributeDialog eventId={event.id!} attributeTypes={attributeTypes} />
            <Badge variant={event.published ? "default" : "secondary"}>
                {event.published ? "Published" : "Unpublished"}
            </Badge>
            <Badge variant="outline">{event.analysis}</Badge>
            <Badge variant="outline">{event.threat_level_id}</Badge>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex flex-wrap h-auto justify-start gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="attributes">Attributes ({event.Attribute?.length || 0})</TabsTrigger>
          <TabsTrigger value="sightings">Sightings ({sightings.length})</TabsTrigger>
          <TabsTrigger value="shadow-attributes">Shadow Attributes ({event.ShadowAttribute?.length || 0})</TabsTrigger>
          <TabsTrigger value="reports">Reports ({event.EventReport?.length || 0})</TabsTrigger>
          <TabsTrigger value="objects">Objects ({event.Object?.length || 0})</TabsTrigger>
          <TabsTrigger value="galaxies">Galaxies ({event.Galaxy?.length || 0})</TabsTrigger>
          <TabsTrigger value="correlations">Correlations ({event.RelatedEvent?.length || 0})</TabsTrigger>
          <TabsTrigger value="analyst-data">Analyst Data</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">UUID</p>
                    <p className="text-sm font-mono break-all">{event.uuid}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Date</p>
                    <p className="text-sm">{event.date}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Owner Org</p>
                    <p className="text-sm">{event.org_id}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Creator Org</p>
                    <p className="text-sm">{event.orgc_id}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {event.Tag?.map((tag: any) => (
                            <Badge key={tag.id} variant="secondary" style={{ backgroundColor: tag.colour ? `#${tag.colour}` : undefined, color: tag.colour ? getContrastColor(tag.colour) : undefined }}>
                                {tag.name}
                            </Badge>
                        ))}
                        {(!event.Tag || event.Tag.length === 0) && <p className="text-sm text-muted-foreground">No tags</p>}
                    </div>
                </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attributes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Attributes</CardTitle>
              <CardDescription>Indicators and attributes associated with this event.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[600px]">
                    <thead className="text-muted-foreground font-medium border-b">
                        <tr>
                            <th className="py-2">Date</th>
                            <th className="py-2">Category</th>
                            <th className="py-2">Type</th>
                            <th className="py-2">Value</th>
                            <th className="py-2">Comment</th>
                            <th className="py-2 w-[50px]"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {event.Attribute?.map((attr: any) => (
                            <tr key={attr.id} className="border-b last:border-0 hover:bg-muted/50 group">
                                <td className="py-2 whitespace-nowrap">{format(new Date(attr.timestamp * 1000), 'yyyy-MM-dd')}</td>
                                <td className="py-2 whitespace-nowrap">{attr.category}</td>
                                <td className="py-2 whitespace-nowrap">{attr.type}</td>
                                <td className="py-2 font-mono break-all min-w-[200px]">{attr.value}</td>
                                <td className="py-2 text-muted-foreground min-w-[150px]">{attr.comment}</td>
                                <td className="py-2 text-right">
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={() => handleDeleteAttribute(attr.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                  </table>
                  </div>
                </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sightings" className="mt-6">
            <SightingsView sightings={sightings} />
        </TabsContent>

        <TabsContent value="shadow-attributes" className="mt-6">
            <ShadowAttributesView shadowAttributes={event.ShadowAttribute || []} />
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
            <EventReportsView reports={event.EventReport || []} />
        </TabsContent>

        <TabsContent value="objects" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {event.Object?.map((obj: any) => (
                    <Card key={obj.id}>
                        <CardHeader>
                            <CardTitle className="text-base">{obj.name}</CardTitle>
                            <CardDescription>{obj.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {obj.Attribute?.map((attr: any) => (
                                    <div key={attr.id} className="text-sm">
                                        <span className="font-medium text-muted-foreground">{attr.object_relation}: </span>
                                        <span className="font-mono">{attr.value}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                 {(!event.Object || event.Object.length === 0) && <p className="text-sm text-muted-foreground col-span-full">No objects found.</p>}
            </div>
        </TabsContent>

        <TabsContent value="galaxies" className="mt-6">
             <div className="grid gap-6 md:grid-cols-2">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {event.Galaxy?.map((galaxy: any) => (
                    <Card key={galaxy.id}>
                        <CardHeader>
                            <CardTitle>{galaxy.name}</CardTitle>
                            <CardDescription>{galaxy.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="flex flex-wrap gap-2">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {galaxy.GalaxyCluster?.map((cluster: any) => (
                                    <Badge key={cluster.id} variant="outline">
                                        {cluster.value}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {(!event.Galaxy || event.Galaxy.length === 0) && <p className="text-sm text-muted-foreground col-span-full">No galaxies found.</p>}
             </div>
        </TabsContent>

        <TabsContent value="correlations" className="mt-6">
            <CorrelationsView relatedEvents={event.RelatedEvent || []} />
        </TabsContent>

        <TabsContent value="analyst-data" className="mt-6">
            <AnalystDataSection event={event} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function getContrastColor(hexcolor: string) {
    // If a leading # is provided, remove it
    if (hexcolor.slice(0, 1) === '#') {
        hexcolor = hexcolor.slice(1);
    }

    // Convert to RGB value
    const r = parseInt(hexcolor.substr(0,2),16);
    const g = parseInt(hexcolor.substr(2,2),16);
    const b = parseInt(hexcolor.substr(4,2),16);

    // Get YIQ ratio
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;

    // Check contrast
    return (yiq >= 128) ? 'black' : 'white';
}
