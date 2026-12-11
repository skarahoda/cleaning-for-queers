import type { ComponentPropsWithoutRef } from "react";

type TableElement = "table" | "thead" | "tbody" | "tr" | "th" | "td";
type TableProps<Element extends TableElement> = Omit<
  ComponentPropsWithoutRef<Element>,
  "className" | "style"
>;

export function Table({
  fixedLayout = false,
  ...props
}: TableProps<"table"> & { fixedLayout?: boolean }) {
  return (
    <table
      {...props}
      className={
        fixedLayout
          ? "w-full table-fixed border-collapse text-left"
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
  return <tbody {...props} className="divide-y divide-line" />;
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
  return <th {...props} scope={scope} className="px-4 py-3 font-bold" />;
}

export function TableCell(props: TableProps<"td">) {
  return <td {...props} className="px-4 py-3 align-top" />;
}
