import { useEffect, useMemo, useState } from "react";

import ArchitectureDiagram from "@/components/diagrams/architecture-diagram";
import {
  LAYERS,
  LayerRow,
  PRINCIPLES,
  type Layer,
} from "@/components/sections/cloud-architecture-layers";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { CLOUD_ARCHITECTURE } from "@/data/cloud-architecture";

/**
 * Reference architecture section: a controlled ArchitectureDiagram driven by
 * a list of layer buttons. The diagram's active node is derived from a
 * transient hover / focus value with the pinned layer as the fallback, so
 * the graph's own hover and Escape handling composes with the list.
 */
export default function CloudArchitecture() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinnedLayer, setPinnedLayer] = useState<string | null>(null);

  const pinnedNode = useMemo(
    () => LAYERS.find((l) => l.id === pinnedLayer)?.nodes[0] ?? null,
    [pinnedLayer],
  );
  const active = hovered ?? pinnedNode;

  useEffect(() => {
    if (!pinnedLayer) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setPinnedLayer(null);
        setHovered(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pinnedLayer]);

  const togglePin = (layer: Layer) => {
    setPinnedLayer((cur) => (cur === layer.id ? null : layer.id));
    setHovered(layer.nodes[0]);
  };

  return (
    <Section
      id="cloud"
      index="04"
      eyebrow="Reference architecture"
      title="How I run an application on Azure."
      lead="A reference pattern I design against, not a claim about one specific production system: traffic enters through an ingress, runs as pods on AKS, reaches managed data over private endpoints, and never sees a secret in code."
      wide
    >
      <div className="grid gap-8 xl:grid-cols-12 xl:items-start">
        <Reveal className="xl:col-span-8">
          <div className="rounded-lg border border-border bg-surface/50 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="eyebrow">Azure · AKS · reference deployment</p>
              <ul
                aria-label="Legend"
                className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground"
              >
                <li className="flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  <span>Traffic</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-ember"
                  />
                  <span>Delivery</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="inline-block w-3 border-t border-dashed border-border-strong"
                  />
                  <span>Scrape / secrets</span>
                </li>
              </ul>
            </div>
            <div className="mx-auto mt-5 max-w-[880px] xl:max-w-none">
              <ArchitectureDiagram
                graph={CLOUD_ARCHITECTURE}
                activeId={active}
                onActiveChange={setHovered}
                scale="md"
              />
            </div>
            <p className="mt-4 hidden font-mono text-[11px] text-subtle md:block">
              Hover or focus a component; click to pin. Escape clears.
            </p>
          </div>
        </Reveal>

        <div className="xl:col-span-4">
          <p id="cloud-layers-label" className="eyebrow mb-3 px-3.5">
            Layers
          </p>
          <RevealGroup as="ul" className="flex flex-col gap-1">
            {LAYERS.map((layer) => (
              <RevealItem key={layer.id} as="li">
                <LayerRow
                  layer={layer}
                  active={active !== null && layer.nodes.includes(active)}
                  pinned={pinnedLayer === layer.id}
                  onHover={setHovered}
                  onToggle={() => togglePin(layer)}
                />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal
            as="ul"
            delay={0.1}
            className="mt-8 grid gap-3 sm:grid-cols-3 xl:grid-cols-1"
          >
            {PRINCIPLES.map((p) => (
              <li
                key={p.title}
                className="rounded-md border border-border bg-background p-4"
              >
                <p className="eyebrow">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
