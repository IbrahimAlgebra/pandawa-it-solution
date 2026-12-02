import Image from "next/image";
import { Card, Chip } from "@heroui/react";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import type { PortfolioItem } from "@/types";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <Card
      variant="default"
      className="group h-full gap-0 overflow-hidden rounded-[1.25rem] border border-line bg-white p-0 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-tint">
        {item.imageSrc ? (
          <Image
            src={item.imageSrc}
            alt={item.imageAlt ?? `Tampilan proyek ${item.name}`}
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
            loading="lazy"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center text-brand/40" aria-hidden="true">
            <ImageIcon className="size-10" strokeWidth={1.5} />
          </div>
        )}
        {item.isPlaceholder ? (
          <Chip size="sm" color="warning" variant="primary" className="absolute top-3 left-3">
            Contoh konten
          </Chip>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <Chip size="sm" variant="soft" color="default" className="w-fit bg-mist text-ink">
          {item.category}
        </Chip>
        <Card.Header className="gap-2">
          <Card.Title
            className="font-heading text-lg font-bold text-ink"
          >
            {item.name}
          </Card.Title>
          <Card.Description className="text-[0.9375rem] leading-relaxed text-ink-muted">
            {item.description}
          </Card.Description>
        </Card.Header>

        <ul className="flex flex-wrap gap-1.5" aria-label="Teknologi yang digunakan">
          {item.stack.map((tech) => (
            <li key={tech}>
              <Chip size="sm" variant="tertiary">
                {tech}
              </Chip>
            </li>
          ))}
        </ul>

        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Kunjungi proyek ${item.name} (membuka tab baru)`}
            className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-semibold text-brand hover:underline"
          >
            Kunjungi proyek
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        ) : null}
      </div>
    </Card>
  );
}
