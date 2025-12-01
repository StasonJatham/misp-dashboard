import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { components } from "@/lib/schema"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

type AttributeList = components["schemas"]["AttributeList"]

interface ShadowAttributesViewProps {
  shadowAttributes: AttributeList
}

export function ShadowAttributesView({ shadowAttributes }: ShadowAttributesViewProps) {
  if (!shadowAttributes || shadowAttributes.length === 0) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
        <p className="text-sm text-muted-foreground">No shadow attributes found.</p>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Shadow Attributes</CardTitle>
        <CardDescription>Proposed attributes from other organizations.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px]">
          <table className="w-full text-sm text-left">
            <thead className="text-muted-foreground font-medium border-b">
              <tr>
                <th className="py-2">Date</th>
                <th className="py-2">Category</th>
                <th className="py-2">Type</th>
                <th className="py-2">Value</th>
                <th className="py-2">Comment</th>
                <th className="py-2 w-[100px]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {shadowAttributes.map((attr: any) => (
                <tr key={attr.id} className="border-b last:border-0 hover:bg-muted/50 group">
                  <td className="py-2">{format(new Date(attr.timestamp * 1000), 'yyyy-MM-dd')}</td>
                  <td className="py-2">{attr.category}</td>
                  <td className="py-2">{attr.type}</td>
                  <td className="py-2 font-mono">{attr.value}</td>
                  <td className="py-2 text-muted-foreground">{attr.comment}</td>
                  <td className="py-2 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-500 hover:text-green-600 hover:bg-green-100">
                            <Check className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
