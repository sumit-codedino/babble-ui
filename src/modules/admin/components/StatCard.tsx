import Link from "next/link";

interface StatCardProps {
    icon: React.ReactNode;
    count: number;
    label: string;
    variant?: "default" | "highlighted";
    href?: string;
}

export function StatCard({
    icon,
    count,
    label,
    variant = "default",
    href,
}: StatCardProps) {
    const cardContent = (
        <div
            className={`flex items-start gap-4 sm:gap-5 flex-1 min-w-0 p-4 sm:p-6 rounded-[20px] sm:rounded-[30px] border transition-all ${
                variant === "highlighted"
                    ? "bg-surface border-foreground/30"
                    : "bg-card-bg border-border"
            } ${href ? "cursor-pointer hover:shadow-modern-lg" : ""} shadow-modern-md`}
        >
            <div className="flex-shrink-0">{icon}</div>
            <div className="flex flex-col gap-1 sm:gap-2 min-w-0">
                <div className="font-bricolage text-2xl sm:text-3xl font-bold leading-none tracking-tight text-foreground">
                    {count}
                </div>
                <div className="font-roboto text-base sm:text-xl text-foreground font-semibold">
                    {label}
                </div>
            </div>
        </div>
    );

    if (href) {
        return (
            <Link href={href} className="flex-1 min-w-0">
                {cardContent}
            </Link>
        );
    }

    return cardContent;
}
