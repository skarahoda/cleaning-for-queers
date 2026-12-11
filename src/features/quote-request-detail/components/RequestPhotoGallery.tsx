import {
  Dialog,
  DialogDisclosure,
  DialogDismiss,
  DialogHeading,
  useDialogStore,
} from "@ariakit/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getQuoteRequestPhoto } from "#data";
import { ChevronDown, X } from "#icons";

type Photo = { filename: string; src?: string | null; label: string };

const iconButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-cream/40 bg-forest-deep/90 text-cream hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2";

function getSlideWidth(track: HTMLDivElement) {
  return track.firstElementChild?.getBoundingClientRect().width ?? 0;
}

function PhotoImage({
  photo,
  fit = "cover",
  thumbnail = false,
  eager = false,
}: {
  photo: Photo;
  fit?: "cover" | "contain";
  thumbnail?: boolean;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || photo.src === null) {
    return (
      <span className="grid size-full place-items-center p-1 text-center text-xs">
        {thumbnail ? "Unavailable" : `${photo.label} couldn’t load.`}
      </span>
    );
  }

  if (!photo.src) return null;

  return (
    <img
      src={photo.src}
      alt={thumbnail ? "" : photo.label}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      onError={() => setFailed(true)}
      className={fit === "cover" ? "size-full object-cover" : "size-full object-contain"}
    />
  );
}

export function RequestPhotoGallery({
  requestId,
  filenames,
}: {
  requestId: string;
  filenames: string[];
}) {
  const viewer = useDialogStore();
  const [selected, setSelected] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<(HTMLButtonElement | null)[]>([]);
  const track = useRef<HTMLDivElement>(null);
  const openingIndex = useRef(0);
  const mountTrack = useCallback((node: HTMLDivElement | null) => {
    track.current = node;
    if (node) node.scrollLeft = openingIndex.current * getSlideWidth(node);
  }, []);
  const [photoSources, setPhotoSources] = useState<Record<string, string | null>>({});

  useEffect(() => {
    const controller = new AbortController();
    const objectUrls: string[] = [];

    for (const filename of filenames) {
      void (async () => {
        try {
          const response = await getQuoteRequestPhoto({
            data: { requestId, filename },
            signal: controller.signal,
          });
          if (!response.ok) throw new Error("Couldn’t load the photo.");
          const blob = await response.blob();
          if (controller.signal.aborted) return;

          const src = URL.createObjectURL(blob);
          objectUrls.push(src);
          setPhotoSources((sources) => ({ ...sources, [filename]: src }));
        } catch {
          if (!controller.signal.aborted) {
            setPhotoSources((sources) => ({ ...sources, [filename]: null }));
          }
        }
      })();
    }

    return () => {
      controller.abort();
      for (const url of objectUrls) URL.revokeObjectURL(url);
    };
  }, [requestId, filenames]);

  const photos = filenames.map((filename) => ({
    filename,
    src: photoSources[filename],
    label: `Photo ${filename.slice("photo-".length, filename.lastIndexOf("."))}`,
  }));
  const lastPhoto = photos.length - 1;
  const activeIndex = Math.min(selected, lastPhoto);
  const activePhoto = photos[activeIndex];
  if (!activePhoto) return null;

  function selectPhoto(index: number) {
    const nextIndex = (index + photos.length) % photos.length;
    if (track.current) track.current.scrollLeft = nextIndex * getSlideWidth(track.current);
    syncSelection(nextIndex);
  }

  function syncSelection(index: number) {
    setSelected(index);
    thumbnails.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  return (
    <>
      <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <li key={photo.filename}>
            <DialogDisclosure
              store={viewer}
              aria-label={`View ${photo.label.toLowerCase()}`}
              onClick={(event) => {
                opener.current = event.currentTarget;
                openingIndex.current = index;
                setSelected(index);
              }}
              className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg bg-sage focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <PhotoImage photo={photo} />
              <span className="absolute right-2 bottom-2 rounded-md bg-forest-deep px-2 py-1 text-xs font-bold text-cream">
                View photo
              </span>
            </DialogDisclosure>
          </li>
        ))}
      </ul>

      <Dialog
        store={viewer}
        finalFocus={opener}
        unmountOnHide
        backdrop={<div className="fixed inset-0 z-40 bg-black/65" />}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            selectPhoto(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
        className="fixed inset-0 z-50 m-auto flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-7xl flex-col gap-3 rounded-xl border border-cream/25 bg-forest-deep p-3 text-cream shadow-2xl sm:h-[95dvh] sm:w-[95vw] sm:gap-4 sm:p-5"
      >
        <header className="flex shrink-0 items-center justify-between gap-4">
          <div>
            <DialogHeading className="text-lg font-bold">Request photos</DialogHeading>
            <p aria-live="polite" className="text-sm text-cream/75">
              {activeIndex + 1} of {photos.length}
            </p>
          </div>
          <DialogDismiss store={viewer} aria-label="Close photo viewer" className={iconButton}>
            <X aria-hidden="true" className="size-6" />
          </DialogDismiss>
        </header>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-black/30">
          <div
            ref={mountTrack}
            role="region"
            aria-label="Photo slides"
            onScroll={(event) => {
              const { scrollLeft } = event.currentTarget;
              const slideWidth = getSlideWidth(event.currentTarget);
              if (!slideWidth) return;
              const index = Math.round(scrollLeft / slideWidth);
              if (
                index !== activeIndex &&
                index >= 0 &&
                index <= lastPhoto &&
                Math.abs(scrollLeft - index * slideWidth) < 1
              ) {
                syncSelection(index);
              }
            }}
            className="flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]"
          >
            {photos.map((photo, index) => (
              <div
                key={photo.filename}
                aria-hidden={index !== activeIndex}
                className="h-full w-full shrink-0 snap-start"
              >
                <PhotoImage photo={photo} fit="contain" eager={index === activeIndex} />
              </div>
            ))}
          </div>
          {photos.length > 1 && (
            <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-4">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => selectPhoto(activeIndex - 1)}
                className={`pointer-events-auto ${iconButton}`}
              >
                <ChevronDown aria-hidden="true" className="size-6 rotate-90" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => selectPhoto(activeIndex + 1)}
                className={`pointer-events-auto ${iconButton}`}
              >
                <ChevronDown aria-hidden="true" className="size-6 -rotate-90" />
              </button>
            </div>
          )}
        </div>

        {photos.length > 1 && (
          <ul
            role="list"
            aria-label="Photo thumbnails"
            className="mx-auto flex w-fit max-w-full shrink-0 snap-x snap-proximity scroll-px-1 gap-2 overflow-x-auto p-1"
          >
            {photos.map((photo, index) => (
              <li key={photo.filename} className="shrink-0 snap-start">
                <button
                  ref={(node) => {
                    thumbnails.current[index] = node;
                  }}
                  type="button"
                  aria-label={`Show ${photo.label.toLowerCase()}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => selectPhoto(index)}
                  className="block size-11 cursor-pointer overflow-hidden rounded-md border-2 border-transparent bg-black/30 opacity-70 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=true]:border-mint aria-[current=true]:opacity-100 sm:size-16"
                >
                  <PhotoImage photo={photo} thumbnail />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Dialog>
    </>
  );
}
