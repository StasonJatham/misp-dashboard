"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { DataTable } from "./data-table"
import { useCallback, useMemo } from "react"
import { PaginationState, ColumnDef, Row } from "@tanstack/react-table"

interface DataTableServerProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pageCount: number
  searchKey?: string
  bulkActions?: (rows: Row<TData>[]) => React.ReactNode
}

export function DataTableServer<TData, TValue>({ 
  columns, 
  data, 
  pageCount, 
  searchKey,
  bulkActions
}: DataTableServerProps<TData, TValue>) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Get current page and limit from URL
  const page = Number(searchParams.get("page")) || 1
  const per_page = Number(searchParams.get("per_page")) || 10

  const pagination = useMemo<PaginationState>(() => ({
    pageIndex: page - 1,
    pageSize: per_page,
  }), [page, per_page])

  const createQueryString = useCallback(
    (params: Record<string, string | number | null>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString())
      
      for (const [key, value] of Object.entries(params)) {
        if (value === null) {
          newSearchParams.delete(key)
        } else {
          newSearchParams.set(key, String(value))
        }
      }
 
      return newSearchParams.toString()
    },
    [searchParams]
  )

  const onPaginationChange = (updaterOrValue: any) => {
    const nextPagination = typeof updaterOrValue === 'function' 
      ? updaterOrValue(pagination)
      : updaterOrValue

    router.push(
      `${pathname}?${createQueryString({
        page: nextPagination.pageIndex + 1,
        per_page: nextPagination.pageSize,
      })}`
    )
  }

  return (
    <DataTable
      columns={columns}
      data={data}
      searchKey={searchKey}
      pageCount={pageCount}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      bulkActions={bulkActions}
    />
  )
}
