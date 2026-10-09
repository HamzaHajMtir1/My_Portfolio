import { useEffect, useRef, useState } from "react";

import { useInView } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";

import StatusDot from "@/components/ui/status-dot";
import { CV_FILENAME, CV_HREF } from "@/data/navigation";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

const COMMAND = "connect --with=hamza";
const CHAR_MS = 28;
const START_DELAY_MS = 350;
const OUTPUT_DELAY_MS = 260;
const STAGGER_MS = 90;

type Channel = {
  id: string;
  label: string;
  href: string;
  text: string;
  kind: "email" | "external" | "download";
};

const CHANNELS: Channel[] = [
  {
    id: "email",
    label: "email",
    href: `mailto:${siteMetadata.email}`,
    text: siteMetadata.email,
    kind: "email",
  },
  {
    id: "linkedin",
    label: "linkedin",
    href: siteMetadata.linkedin,
    text: "/in/hamza-haj-mtir",
    kind: "external",
  },
  {
    id: "github",
    label: "github",
    href: siteMetadata.github,
    text: "@HamzaHajMtir1",
    kind: "external",
  },
  {
    id: "cv",
    label: "cv",
    href: CV_HREF,
    text: CV_FILENAME,
    kind: "download",
  },
];

function Caret({ dim = false }: { dim?: boolean }) {
  return (
    <span
      aria-hidden
      className={classNames(
        "ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.2em] animate-caret-blink",
        dim ? "bg-subtle" : "bg-foreground",
      )}
    />
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard unavailable (permissions, insecure context): nothing to do.
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label="Copy email address"
        className="-my-1.5 ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-subtle transition-colors duration-200 hover:text-foreground"
      >
        {copied ? (
          <Check aria-hidden className="h-3.5 w-3.5 text-success" />
        ) : (
          <Copy aria-hidden className="h-3.5 w-3.5" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}

function ChannelLink({ channel }: { channel: Channel }) {
  const external = channel.kind === "external";
  return (
    <a
      href={channel.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(channel.kind === "download" ? { download: CV_FILENAME } : {})}
      className="-my-1.5 inline-flex min-h-[40px] min-w-0 items-center gap-1 py-1.5 text-foreground underline decoration-border-strong decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
    >
      <span className="break-all">{channel.text}</span>
      {external && (
        <>
          <ArrowUpRight aria-hidden className="h-3 w-3 shrink-0" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
      {channel.kind === "download" && (
        <Download aria-hidden className="h-3 w-3 shrink-0" />
      )}
    </a>
  );
}

/**
 * Terminal-style list of contact channels. The command types itself when the
 * panel scrolls into view (motion-safe); the server render and reduced motion
 * show everything immediately so no link is ever hidden.
 */
export default function ContactTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const motionSafe = useMotionSafe();

  const [armed, setArmed] = useState(false);
  const [typed, setTyped] = useState(COMMAND.length);
  const [outputVisible, setOutputVisible] = useState(true);

  // Arm the animation after hydration so SSR shows the complete panel.
  useEffect(() => {
    if (!motionSafe) {
      setArmed(false);
      setTyped(COMMAND.length);
      setOutputVisible(true);
      return;
    }
    setArmed(true);
    setTyped(0);
    setOutputVisible(false);
  }, [motionSafe]);

  useEffect(() => {
    if (!armed || !inView) return;
    let count = 0;
    let interval: number | undefined;
    let outputTimer: number | undefined;

    const startTimer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= COMMAND.length) {
          window.clearInterval(interval);
          outputTimer = window.setTimeout(
            () => setOutputVisible(true),
            OUTPUT_DELAY_MS,
          );
        }
      }, CHAR_MS);
    }, START_DELAY_MS);

    return () => {
      window.clearTimeout(startTimer);
      if (interval) window.clearInterval(interval);
      if (outputTimer) window.clearTimeout(outputTimer);
    };
  }, [armed, inView]);

  const animateOutput = armed && outputVisible;
  const delay = (index: number) =>
    animateOutput ? { animationDelay: `${index * STAGGER_MS}ms` } : undefined;

  return (
    <div
      ref={ref}
      className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-elevated"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <p className="eyebrow">connect.sh</p>
        <p className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
          <StatusDot tone="success" pulse size={7} />
          ready
        </p>
      </div>

      <div className="flex-1 p-5 font-mono text-[12px] leading-7 xs:text-[13px]">
        <p className="text-foreground">
          <span className="text-subtle">$ </span>
          <span className="sr-only">{COMMAND}</span>
          <span aria-hidden>{COMMAND.slice(0, typed)}</span>
          {!outputVisible && <Caret />}
        </p>

        <ul
          className={classNames("mt-2", !outputVisible && "invisible")}
          aria-hidden={outputVisible ? undefined : true}
        >
          {CHANNELS.map((channel, index) => (
            <li
              key={channel.id}
              className={classNames(
                "flex items-center gap-3 py-1.5",
                animateOutput && "animate-fade-in",
              )}
              style={delay(index)}
            >
              <span className="w-16 shrink-0 text-muted-foreground xs:w-20">
                {channel.label}
              </span>
              <ChannelLink channel={channel} />
              {channel.kind === "email" && <CopyButton value={channel.text} />}
            </li>
          ))}
        </ul>

        <p
          aria-hidden
          className={classNames(
            "mt-2 text-subtle",
            !outputVisible && "invisible",
            animateOutput && "animate-fade-in",
          )}
          style={delay(CHANNELS.length)}
        >
          $ <Caret dim />
        </p>
      </div>
    </div>
  );
}
