"use client"

import { DataTable } from "@/components/ui/data-table"
import { columns, Feed } from "./columns"
import { FeedBulkActions } from "@/components/feeds/feed-bulk-actions"

interface FeedsTableProps {
    data: Feed[]
}

export function FeedsTable({ data }: FeedsTableProps) {
    return (
        <DataTable 
            columns={columns} 
            data={data} 
            searchKey="name" 
            bulkActions={(rows) => <FeedBulkActions rows={rows} />} 
        />
    )
}
