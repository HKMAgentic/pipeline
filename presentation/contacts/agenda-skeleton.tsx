import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Blocs gris animés, arrêtés si l'utilisateur a demandé moins d'animations.
const pulse = "motion-reduce:animate-none";

// Fausse carte : mêmes marges et mêmes hauteurs que ContactCard, pour éviter un saut de mise en page.
function SkeletonCard() {
  return (
    <div
      data-slot="skeleton-card"
      className="bg-card ring-border relative overflow-hidden rounded-lg ring-1"
    >
      <div className="p-4 pr-28 sm:p-5 sm:pr-28">
        <Skeleton className={cn("h-6 w-40", pulse)} />
        <Skeleton className={cn("mt-1.5 h-4 w-28", pulse)} />
        <Skeleton className={cn("mt-3 h-5 w-24 rounded-sm", pulse)} />
        <Skeleton className={cn("mt-4 h-3 w-24", pulse)} />
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <Skeleton className={cn("h-8 w-36", pulse)} />
          <Skeleton className={cn("h-8 w-36", pulse)} />
        </div>
      </div>
      <div className="bg-muted/50 border-border flex flex-wrap items-center gap-2 border-t px-4 py-3 sm:px-5">
        <Skeleton className={cn("h-8 w-24", pulse)} />
        <Skeleton className={cn("h-8 w-32", pulse)} />
      </div>
      <Skeleton className={cn("absolute top-3 right-3 size-[88px] rounded-full sm:top-4 sm:right-4", pulse)} />
    </div>
  );
}

function SkeletonSection({ titleClassName, cards }: { titleClassName: string; cards: number }) {
  return (
    <section>
      <Skeleton className={cn(titleClassName, pulse)} />
      <div className="mt-4 grid gap-3">
        {Array.from({ length: cards }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </section>
  );
}

// Remplace les sections « Relances du jour » et « À venir » pendant le chargement.
export function AgendaSkeleton() {
  return (
    <div className="grid gap-10" aria-busy="true">
      <span className="sr-only">Chargement des contacts</span>
      <div aria-hidden="true" className="contents">
        <SkeletonSection titleClassName="h-9 w-64" cards={3} />
        <SkeletonSection titleClassName="h-8 w-36" cards={2} />
      </div>
    </div>
  );
}

// Barre du bandeau (fond sombre de l'en-tête : tokens « sidebar »).
export function SummarySkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Chargement des relances</span>
      <Skeleton aria-hidden="true" className={cn("bg-sidebar-foreground/20 h-5 w-56", pulse)} />
    </div>
  );
}
