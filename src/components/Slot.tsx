import { isPlaceholder } from "@/lib/placeholders";

/** Text from the data file. In development, a slot you still need to fill stands out. */
export function Slot({ children }: { children: string }) {
  if (!isPlaceholder(children)) return children;
  return <mark className="bg-transparent text-inherit outline-1 outline-offset-2 outline-dashed">{children}</mark>;
}
