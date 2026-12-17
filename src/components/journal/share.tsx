"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const button = "inline-flex h-12 items-center justify-center rounded-full px-6 text-[0.95rem] font-medium transition";
const sky = `${button} bg-sky text-on-sky hover:opacity-90`;
const outline = `${button} border border-line-strong text-fg hover:border-fg/50`;

// Phones and tablets get their own share menu. Laptops keep the plain links, even where the menu exists.
const hasShareMenu = () => "share" in navigator && matchMedia("(pointer: coarse)").matches;
const never = () => () => {};

/**
 * "Pass it on", at the end of each post. Plain links and the browser's own share menu: no network scripts.
 * Instagram has no share link, so it gets a picture made for Stories, with the post's address copied
 * for the Link sticker.
 */
export function Share({ url, title, story }: { url: string; title: string; story: string }) {
  const menu = useSyncExternalStore(never, hasShareMenu, () => false);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const picture = useRef<Promise<File> | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  };

  const copyLink = async () => {
    if (await copy()) {
      setNote("");
      setCopied(true);
    } else setNote(`Your browser blocked copying. The link is ${url}`);
  };

  const openMenu = () => navigator.share({ title, url }).catch(() => {}); // Closing the menu rejects too.

  // Starts on press, not on click: the share menu only opens soon after a tap, so the picture must be ready.
  const loadPicture = () =>
    (picture.current ??= fetch(story)
      .then((r) => {
        if (!r.ok) throw new Error("No picture");
        return r.blob();
      })
      .then((b) => new File([b], "story.png", { type: "image/png" }))
      .catch((e) => {
        picture.current = null;
        throw e;
      }));

  const shareStory = async () => {
    const linkCopied = await copy();
    const link = linkCopied ? "Link copied. Paste it into a Link sticker" : `Add a Link sticker with ${url}`;
    try {
      const file = await loadPicture();
      // Only the file and an empty title: with text or a link, Instagram may not offer Stories.
      const data = { files: [file], title: "" };
      if (menu && navigator.canShare?.(data)) {
        setNote(`${link} so people can open the post.`);
        try {
          await navigator.share(data);
          return;
        } catch (e) {
          if (e instanceof DOMException && e.name === "AbortError") return;
        }
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = `${story.split("/").at(-2)}-story.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      setNote(`Picture saved. Add it to your story. ${link}.`);
    } catch {
      setNote("The picture didn't load. Please try again.");
    }
  };

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const networks = [
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["X", `https://x.com/intent/post?text=${t}&url=${u}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
  ];

  return (
    <section aria-labelledby="share" className="mt-12 border-t border-line-strong py-8">
      <h2 id="share" className="font-serif text-[2.5rem] leading-none">
        Pass it <em className="text-accent">on.</em>
      </h2>
      <p className="mt-2.5 text-muted">Know someone who&apos;d like this one?</p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {menu && (
          <button type="button" onClick={openMenu} className={sky}>
            Share
          </button>
        )}
        <button type="button" onClick={copyLink} className={`min-w-32 ${menu ? outline : sky}`}>
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
        </button>
        {!menu &&
          networks.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" className={outline}>
              <span className="sr-only">Share on </span>
              {name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        <button type="button" onPointerDown={() => loadPicture().catch(() => {})} onClick={shareStory} className={outline}>
          Instagram story
        </button>
      </div>
      <p aria-live="polite" className="text-sm text-muted not-empty:mt-4">
        {note}
      </p>
    </section>
  );
}
