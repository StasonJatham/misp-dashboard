import { mispClient } from "@/lib/api-client"
import { FeedsTable } from "./feeds-table"
import { AddFeedDialog } from "@/components/feeds/add-feed-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function FeedsPage() {
  let feeds = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const feedsData = await mispClient.getFeeds() as any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    feeds = Array.isArray(feedsData) ? feedsData.map((item: any) => item.Feed || item) : [];
  } catch (e) {
      console.error("Failed to fetch feeds", e);
  }

  return (
    <div className="container mx-auto p-4 md:py-10">
      <PageHeader 
        title="Feeds" 
        description="Feeds are remote or local resources containing indicators that can be automatically imported into MISP at regular intervals. Feeds can be structured in MISP format, CSV format or even free-text format."
        externalDocs="https://www.circl.lu/doc/misp/managing-feeds/#feeds"
      >
        <AddFeedDialog />
      </PageHeader>
      <FeedsTable data={feeds} />
    </div>
  )
}
