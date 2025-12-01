"use client"

import { ColumnDef } from "@tanstack/react-table"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type News = any

export const columns: ColumnDef<News>[] = [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "content",
    header: "Content",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
]
