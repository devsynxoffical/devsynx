"use client";

import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  label: string;
  framed?: boolean;
  eager?: boolean;
};

/** Search Console screenshot that opens full size in a dialog. */
export function Shot({ src, alt, label, framed = true, eager = false }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const img = (
    <img
      src={src}
      alt={alt}
      width={1254}
      height={461}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
  return (
    <>
      <button
        type="button"
        className="sp-zoom"
        onClick={() => ref.current?.showModal()}
        aria-label={`Enlarge screenshot: ${label}`}
      >
        {framed ? (
          <div className="sp-frame">
            <div className="sp-frame__bar">
              <i />
              <i />
              <i />
              <span>Google Search Console · {label}</span>
            </div>
            {img}
          </div>
        ) : (
          img
        )}
      </button>
      <dialog
        ref={ref}
        className="sp-dialog"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="sp-dialog__bar">
          <span>Google Search Console · {label}</span>
          <button type="button" className="sp-dialog__close" onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
        <img src={src} alt={alt} width={1254} height={461} loading="lazy" decoding="async" />
      </dialog>
    </>
  );
}
