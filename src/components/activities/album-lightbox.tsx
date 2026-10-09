import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import NextImage from "next/image";

import { Dialog } from "@headlessui/react";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Play,
  X,
} from "lucide-react";

import { type Album, type MediaItem } from "@/data/activities";
import { classNames } from "@/utility/classNames";

const NAV_BUTTON =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-border bg-elevated text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40";

interface MediaViewProps {
  media: MediaItem;
  failed: boolean;
  onError: () => void;
}

function MediaView({ media, failed, onError }: MediaViewProps) {
  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
        <ImageIcon size={32} aria-hidden />
        <p className="text-sm">Media unavailable</p>
      </div>
    );
  }
  if (media.type === "video") {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <video
          src={media.src}
          controls
          preload="metadata"
          playsInline
          poster={media.thumbnail}
          aria-label={media.alt}
          className="max-h-full max-w-full rounded-md border border-border bg-background"
          onError={onError}
        >
          Your browser does not support video playback.
        </video>
      </div>
    );
  }
  return (
    <NextImage
      src={media.src}
      alt={media.alt}
      fill
      sizes="(max-width: 1024px) 100vw, 1024px"
      className="object-contain"
      onError={onError}
    />
  );
}

function Thumb({ media, failed, onError }: MediaViewProps) {
  const src = media.type === "video" ? media.thumbnail : media.src;
  if (!src || failed) {
    return (
      <span className="flex h-full w-full items-center justify-center bg-surface-2 text-muted-foreground">
        {media.type === "image" && <ImageIcon size={16} aria-hidden />}
      </span>
    );
  }
  return (
    <NextImage
      src={src}
      alt=""
      fill
      sizes="112px"
      className="object-cover"
      onError={onError}
    />
  );
}

export interface AlbumLightboxProps {
  album: Album | null;
  onClose: () => void;
}

/**
 * Album viewer built on Headless UI Dialog (focus trap, Escape, scroll lock,
 * aria-modal). Arrow keys move between items unless the video controls own
 * focus; the thumbnail strip keeps the current item in view.
 * Mount it with `key={album.id}` so the index resets per album.
 */
export default function AlbumLightbox({ album, onClose }: AlbumLightboxProps) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const activeThumb = useRef<HTMLButtonElement>(null);

  const media = album?.media ?? [];
  const count = media.length;
  const current = media[index];

  useEffect(() => {
    activeThumb.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [index]);

  if (!album || !current) return null;

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(count - 1, i + 1));
  const markFailed = (id: string) =>
    setFailed((list) => (list.includes(id) ? list : [...list, id]));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Native video controls use the arrow keys for seeking.
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  return (
    <Dialog open onClose={onClose} className="relative z-[100]">
      <div aria-hidden className="fixed inset-0 bg-background/95" />
      <div className="fixed inset-0 flex">
        <Dialog.Panel
          onKeyDown={onKeyDown}
          className="flex h-full w-full flex-col motion-safe:animate-fade-in"
        >
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <Dialog.Title className="truncate text-sm font-semibold text-foreground">
                {album.title}
              </Dialog.Title>
              <p
                aria-live="polite"
                className="mt-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {index + 1} / {count}
                <span className="text-subtle"> · {album.date}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close album"
              className={NAV_BUTTON}
            >
              <X size={18} aria-hidden />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-16 py-4 sm:px-20">
            <button
              type="button"
              onClick={prev}
              disabled={index === 0}
              aria-label="Previous item"
              className={classNames(
                NAV_BUTTON,
                "absolute left-3 top-1/2 -translate-y-1/2 sm:left-5",
              )}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>

            <figure
              key={current.id}
              className="flex h-full w-full max-w-5xl flex-col items-center justify-center"
            >
              <div className="relative min-h-0 w-full flex-1">
                <MediaView
                  media={current}
                  failed={failed.includes(current.id)}
                  onError={() => markFailed(current.id)}
                />
              </div>
              {current.caption && (
                <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                  {current.caption}
                </figcaption>
              )}
            </figure>

            <button
              type="button"
              onClick={next}
              disabled={index === count - 1}
              aria-label="Next item"
              className={classNames(
                NAV_BUTTON,
                "absolute right-3 top-1/2 -translate-y-1/2 sm:right-5",
              )}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>

          <div className="border-t border-border px-4 py-3 sm:px-6">
            <ul
              aria-label="Album items"
              className="scrollbar-thin mx-auto flex max-w-4xl gap-2 overflow-x-auto pb-1"
            >
              {media.map((item, i) => {
                const active = i === index;
                const kind = item.type === "video" ? "Video" : "Image";
                return (
                  <li key={item.id} className="shrink-0">
                    <button
                      ref={active ? activeThumb : undefined}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${kind} ${i + 1} of ${count}`}
                      aria-current={active ? "true" : undefined}
                      className={classNames(
                        "relative block aspect-video w-24 overflow-hidden rounded-sm border transition-[border-color,opacity] duration-200 sm:w-28",
                        active
                          ? "border-accent opacity-100"
                          : "border-border opacity-60 hover:opacity-100",
                      )}
                    >
                      <Thumb
                        media={item}
                        failed={failed.includes(`thumb-${item.id}`)}
                        onError={() => markFailed(`thumb-${item.id}`)}
                      />
                      {item.type === "video" && (
                        <span className="absolute inset-0 flex items-center justify-center bg-background/50 text-foreground">
                          <Play size={16} aria-hidden />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
