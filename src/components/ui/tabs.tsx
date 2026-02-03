import { cn } from "@/lib/utils";
import { createContext, useContext, useState, type HTMLAttributes, type ReactNode } from "react";

const TabsContext = createContext<{ value: string; onChange: (v: string) => void }>({ value: "", onChange: () => {} });

export function Tabs({ defaultValue, children, className, ...props }: { defaultValue: string; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  const [value, setValue] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, onChange: setValue }}>
      <div className={className} {...props}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("inline-flex h-10 items-center justify-start rounded-md bg-[var(--color-muted)] p-1 text-[var(--color-muted-foreground)] gap-1", className)} {...props} />;
}

export function TabsTrigger({ value, className, ...props }: { value: string } & HTMLAttributes<HTMLButtonElement>) {
  const ctx = useContext(TabsContext);
  const active = ctx.value === value;
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all",
        active ? "bg-[var(--color-background)] text-[var(--color-foreground)] shadow-sm" : "hover:text-[var(--color-foreground)]",
        className
      )}
      onClick={() => ctx.onChange(value)}
      {...props}
    />
  );
}

export function TabsContent({ value, className, ...props }: { value: string } & HTMLAttributes<HTMLDivElement>) {
  const ctx = useContext(TabsContext);
  if (ctx.value !== value) return null;
  return <div className={cn("mt-4", className)} {...props} />;
}
