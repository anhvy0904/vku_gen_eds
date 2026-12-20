import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  FileUp,
} from "lucide-react";
import { get, set } from "idb-keyval";
import { sharedSlides, slideUrl, verifyBytes } from "./materials";
import { chapters, course } from "./course";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
export async function verified(file: File, hash: string) {
  return verifyBytes(await file.arrayBuffer(), hash);
}
export function Upload({
  onLoad,
  hash,
  label,
}: {
  onLoad: (data: ArrayBuffer) => Promise<void>;
  hash: string;
  label: string;
}) {
  const [err, error] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={ref}
        hidden
        type="file"
        accept={hash === course.hash ? ".json" : ".pdf"}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file)
            try {
              error("");
              await onLoad(await verified(file, hash));
            } catch (ex) {
              error(String(ex));
            }
        }}
      />
      <button className="outline" onClick={() => ref.current?.click()}>
        <FileUp />
        {label}
      </button>
      {err && <p role="alert">{err}</p>}
    </>
  );
}
export function Dialog({
  title,
  close,
  children,
  slidePopup = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  slidePopup?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      className={slidePopup ? "slide-popup" : ""}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="stack">
        <div className="row between">
          <h2>{title}</h2>
          <button aria-label="Đóng" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export type Source = { chapter: number; page: number; summary: string };
export function Reader({
  source,
  close,
}: {
  source: Source;
  close: () => void;
}) {
  const [c, title, name, count, hash] = chapters[source.chapter - 2],
    [p, page] = useState(source.page),
    [z, zoom] = useState(1),
    [ver, reload] = useState(0),
    [msg, info] = useState("Đang mở trang…");
  const canvas = useRef<HTMLCanvasElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target instanceof HTMLInputElement
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        page((n) =>
          Math.min(count, Math.max(1, n + (e.key === "ArrowRight" ? 1 : -1))),
        );
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [count]);
  useEffect(() => {
    let stopped = false,
      dispose = () => {};

    scroller.current?.scrollTo(0, 0);
    if (sharedSlides) return;
    info("Đang mở trang…");
    async function render() {
      const data = await get<ArrayBuffer>(hash).catch(() => undefined);
      if (stopped) return;
      if (!data) {
        if (!stopped)
          info(
            "Chọn bản PDF gốc để xem trang này. Tệp chỉ lưu trên trình duyệt.",
          );
        return;
      }
      const pdf = await import("pdfjs-dist");
      if (stopped) return;
      pdf.GlobalWorkerOptions.workerSrc = worker;
      const task = pdf.getDocument({
        data,
        wasmUrl: location.origin + "/pdf-wasm/",
      } as Parameters<typeof pdf.getDocument>[0]);
      dispose = () => {
        void task.destroy();
      };
      const doc = await task.promise;
      const sheet = await doc.getPage(p);
      if (stopped) return;
      const el = canvas.current!,
        viewport = sheet.getViewport({ scale: 3 });
      el.width = viewport.width;
      el.height = viewport.height;
      await sheet.render({ canvas: el, viewport }).promise;
      if (!stopped) info("");
    }
    render().catch(() => {
      if (!stopped)
        info(
          "Không tải được trang này. Hãy thử lại hoặc dùng bản PDF trên máy.",
        );
    });
    return () => {
      stopped = true;

      dispose();
    };
  }, [hash, p, ver, c]);
  const src = slideUrl(c, p, ver);
  const [image, setImage] = useState({ src: "", failed: false });
  const failed = sharedSlides
    ? image.src === src && image.failed
    : msg.startsWith("Không");
  const busy = sharedSlides ? image.src !== src : !!msg && !failed;
  return (
    <Dialog title={"Chương " + c + " · Trang " + p} close={close} slidePopup>
      <small>{title}</small>
      <div ref={scroller} className="slide-frame" aria-busy={busy}>
        {sharedSlides ? (
          <>
            {busy && <p role="status">Đang mở trang…</p>}
            {failed && (
              <p role="alert">
                Chưa tải được ảnh slide. Hãy kiểm tra kết nối và thử lại.
              </p>
            )}
            <img
              key={src}
              src={src}
              alt={"Slide C" + c + " trang " + p}
              hidden={busy || failed}
              width={2048}
              style={{ width: z * 100 + "%", height: "auto", maxWidth: "none" }}
              onLoad={() => setImage({ src, failed: false })}
              onError={() => setImage({ src, failed: true })}
            />
          </>
        ) : (
          <>
            {msg && <p role="status">{msg}</p>}
            <canvas
              role="img"
              aria-label={"Slide C" + c + " trang " + p}
              hidden={!!msg}
              ref={canvas}
              style={{ width: z * 100 + "%" }}
            />
          </>
        )}
      </div>
      <div className="slide-controls">
        <div className="row">
          <button
            aria-label="Trang trước"
            disabled={p === 1}
            onClick={() => page(p - 1)}
          >
            <ChevronLeft />
          </button>
          <input
            key={p}
            aria-label="Trang PDF"
            style={{ width: 75 }}
            type="number"
            defaultValue={p}
            min={1}
            max={count}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            onBlur={(e) => {
              const v = e.target.value
                ? Math.min(count, Math.max(1, Math.floor(+e.target.value)))
                : p;
              page(v);
              e.target.value = String(v);
            }}
          />{" "}
          / {count}
          <button
            aria-label="Trang sau"
            disabled={p === count}
            onClick={() => page(p + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="row">
          <button
            aria-label="Thu nhỏ"
            disabled={z <= 1}
            onClick={() => zoom(z - 0.5)}
          >
            <ZoomOut />
          </button>
          {z * 100}%
          <button
            aria-label="Phóng to"
            disabled={z >= 3}
            onClick={() => zoom(z + 0.5)}
          >
            <ZoomIn />
          </button>
        </div>
      </div>
      {failed && (
        <button className="outline" onClick={() => reload(ver + 1)}>
          Thử lại
        </button>
      )}

      {!sharedSlides && (
        <>
          <small>{name}</small>
          <Upload
            hash={hash}
            label="Chọn tệp PDF"
            onLoad={async (data) => {
              await set(hash, data);
              reload(ver + 1);
            }}
          />
        </>
      )}
      <div className="slide-footer">
        {p === source.page && (
          <details className="slide-note">
            <summary>Ghi nhớ</summary>
            <p>{source.summary}</p>
          </details>
        )}
        <button className="primary" onClick={close}>
          Quay lại
        </button>
      </div>
    </Dialog>
  );
}
