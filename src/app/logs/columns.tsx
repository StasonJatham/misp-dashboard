"use client"

import { ColumnDef } from "@tanstack/react-table"
import { components } from "@/lib/schema"

export type Log = components["schemas"]["Log"]

export const columns: ColumnDef<Log>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "action",
    header: "Action",
  },
  {
    accessorKey: "model",
    cell: ({ row }) => <span className="hidden md:inline">{row.getValue("model")}</span>,
    header: () => <div className="hidden md:block">Model</div>,
  },
  {
    accessorKey: "created",
    cell: ({ row }) => <span className="hidden md:inline">{row.getValue("created")}</span>,
    header: () => <div className="hidden md:block">Created</div>,
  },
  {
    accessorKey: "email",
    header: "User",
  },
  {
    accessorKey: "ip",
    cell: ({ row }) => <span className="hidden md:inline">{row.getValue("ip")}</span>,
    header: () => <div className="hidden md:block">IP</div>,
  },
]
