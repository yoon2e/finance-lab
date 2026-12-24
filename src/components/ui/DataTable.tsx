import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type DataTableProps = {
  caption: string;
  headers: readonly [string, ...string[]];
  rows: readonly (readonly ReactNode[])[];
  footer?: readonly ReactNode[];
  className?: string;
};

export function DataTable({ caption, headers, rows, footer, className }: DataTableProps) {
  function renderCells(cells: readonly ReactNode[]) {
    return cells.map((cell, i) =>
      i === 0 ? (
        <th key={i} scope="row" className="px-3 py-2.5 text-left font-medium">
          {cell}
        </th>
      ) : (
        <td key={i} className="px-3 py-2.5">
          {cell}
        </td>
      ),
    );
  }
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn('rounded-metric border-border max-w-full overflow-auto border', className)}
    >
      <table className="w-full text-right text-sm whitespace-nowrap tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-page text-muted-strong sticky top-0">
          <tr>
            {headers.map((label, i) => (
              <th key={i} scope="col" className="px-3 py-2.5 font-semibold first:text-left">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="text-muted p-4 text-center">
                자료 없음
              </td>
            </tr>
          ) : (
            rows.map((cells, i) => (
              <tr key={i} className="border-border border-t">
                {renderCells(cells)}
              </tr>
            ))
          )}
        </tbody>
        {footer && (
          <tfoot className="border-border bg-selected text-primary border-t font-bold">
            <tr>{renderCells(footer)}</tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
