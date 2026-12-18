import type { ComponentPropsWithoutRef } from "react";

type TableElement = "table" | "thead" | "tbody" | "tr" | "th" | "td";
type TableProps<Element extends TableElement> = Omit<
  ComponentPropsWithoutRef<Element>,
  "className" | "style"
>;

export function Table({
  scrollable = false,
  ...props
}: TableProps<"table"> & { scrollable?: boolean }) {
  return (
    <table
      {...props}
      className={
        scrollable
          ? "flex min-h-0 w-full flex-col text-left [&_tr]:grid [&_tr]:grid-cols-(--table-columns) [&>thead]:shrink-0 [&>thead]:overflow-hidden [&>thead]:[scrollbar-gutter:stable] [&>tbody]:min-h-0 [&>tbody]:overflow-auto [&>tbody]:overscroll-contain [&>tbody]:[scrollbar-gutter:stable]"
          : "w-full border-collapse text-left"
      }
    />
  );
}

export function TableHead({
  sticky = false,
  ...props
}: TableProps<"thead"> & { sticky?: boolean }) {
  return <thead {...props} className={sticky ? "sticky top-0 z-1 bg-sage" : "bg-sage"} />;
}

export function TableBody(props: TableProps<"tbody">) {
  return (
    <tbody
      {...props}
      className="divide-y divide-line bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest"
    />
  );
}

export function TableRow({
  interactive = false,
  ...props
}: TableProps<"tr"> & { interactive?: boolean }) {
  return (
    <tr
      {...props}
      className={
        interactive ? "relative isolate hover:bg-sage/40 focus-within:bg-sage/40" : undefined
      }
    />
  );
}

export function TableHeaderCell({ scope = "col", ...props }: TableProps<"th">) {
  return (
    <th
      {...props}
      scope={scope}
      className="px-4 py-3 font-bold inset-shadow-[0_-1px_var(--color-line)]"
    />
  );
}

export function TableCell(props: TableProps<"td">) {
  return <td {...props} className="px-4 py-3 align-top" />;
}
