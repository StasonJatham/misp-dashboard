import { Separator } from "@/components/ui/separator"
import { ExternalLink } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode
  externalDocs?: string
}

export function PageHeader({ title, description, children, externalDocs }: PageHeaderProps) {
  return (
    <div className="space-y-4 mb-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="text-muted-foreground max-w-3xl">
              {description}
            </p>
          )}
          {externalDocs && (
            <Button variant="link" className="p-0 h-auto font-normal text-primary" asChild>
                <Link href={externalDocs} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    Read more in documentation <ExternalLink className="h-3 w-3" />
                </Link>
            </Button>
          )}
        </div>
        {children && <div className="flex items-center space-x-2">{children}</div>}
      </div>
      <Separator />
    </div>
  )
}
