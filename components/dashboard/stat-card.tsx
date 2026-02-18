import { type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: LucideIcon;
  compact?: boolean;
}

export function StatCard({
  title,
  value,
  trend,
  trendUp,
  icon: Icon,
  compact = false,
}: StatCardProps) {
  return (
    <Card className={cn(compact ? "p-3" : "p-4")}>
      <CardHeader className={cn("flex flex-row items-center justify-between space-y-0", compact ? "pb-1 px-0 pt-0" : "pb-2 px-0 pt-0")}>
        <CardTitle className={cn("font-medium text-muted-foreground", compact ? "text-xs" : "text-sm")}>
          {title}
        </CardTitle>
        <Icon className={cn("text-muted-foreground", compact ? "h-3.5 w-3.5" : "h-4 w-4")} />
      </CardHeader>
      <CardContent className="px-0 pb-0 pt-0">
        <div className={cn("font-bold", compact ? "text-xl" : "text-2xl")}>
          {value}
        </div>
        <Badge
          variant="outline"
          className={cn(
            "mt-1 text-xs font-normal",
            trendUp ? "text-emerald-600 border-emerald-200" : "text-red-600 border-red-200"
          )}
        >
          {trend}
        </Badge>
      </CardContent>
    </Card>
  );
}
