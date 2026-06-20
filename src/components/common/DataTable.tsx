import EmptyState from './EmptyState';

interface DataTableProps<T> {
  columns: { key: string; label: string; render?: (item: T) => React.ReactNode }[];
  data: T[];
  onRowClick?: (item: T) => void;
  actions?: (item: T) => React.ReactNode;
}

export default function DataTable<T extends { id: string }>({
  columns,
  data,
  onRowClick,
  actions,
}: DataTableProps<T>) {
  const getCellValue = (item: T, col: { key: string; render?: (item: T) => React.ReactNode }) => {
    if (col.render) return col.render(item);
    return String((item as Record<string, unknown>)[col.key] ?? '');
  };

  if (data.length === 0) {
    return (
      <EmptyState
        title="No data available"
        message="Records will appear here once added"
      />
    );
  }

  return (
    <>
      {/* Mobile & tablet card view */}
      <div className="space-y-3 md:hidden">
        {data.map((item, rowIndex) => (
          <div
            key={item.id}
            className={`card-hover p-3.5 sm:p-4 ${onRowClick ? 'cursor-pointer' : ''}`}
            style={{ animationDelay: `${rowIndex * 40}ms` }}
            onClick={() => onRowClick?.(item)}
          >
            {columns.map((col) => (
              <div key={col.key} className="mobile-card-row">
                <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:text-xs">
                  {col.label}
                </span>
                <span className="mobile-card-value">
                  {getCellValue(item, col)}
                </span>
              </div>
            ))}
            {actions && (
              <div
                className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 xs:flex-row xs:flex-wrap xs:justify-end"
                onClick={(e) => e.stopPropagation()}
              >
                {actions(item)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Desktop table view with horizontal scroll on medium screens */}
      <div className="scrollbar-thin hidden overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-card md:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-slate-50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="whitespace-nowrap px-3 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 lg:px-4 lg:py-3.5"
                >
                  {col.label}
                </th>
              ))}
              {actions && (
                <th className="whitespace-nowrap px-3 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 lg:px-4 lg:py-3.5">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item, rowIndex) => (
              <tr
                key={item.id}
                className={`transition-colors duration-150 hover:bg-red-50/40 ${rowIndex % 2 === 1 ? 'bg-slate-50/40' : ''} ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-3 py-3 text-slate-700 lg:px-4 lg:py-3.5">
                    {getCellValue(item, col)}
                  </td>
                ))}
                {actions && (
                  <td className="whitespace-nowrap px-3 py-3 lg:px-4 lg:py-3.5" onClick={(e) => e.stopPropagation()}>
                    {actions(item)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
