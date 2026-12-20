import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  FileUp,
} from "lucide-react";
import { get, set } from "idb-keyval";
import { chapters, course } from "./course";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
export async function verified(file: File, hash: string) {
  const data = await file.arrayBuffer();
  const digest = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
  )
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");
  if (hash !== digest)
    throw new Error(
      "Tệp không khớp phiên bản đã đối chiếu. Vui lòng chọn đúng tệp gốc.",
    );
  return data;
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
  side = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  side?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      className={side ? "side" : ""}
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
  const [c, , name, count, hash] = chapters[source.chapter - 2],
    [p, page] = useState(source.page),
    [z, zoom] = useState(1),
    [ver, reload] = useState(0),
    [msg, info] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stopped = false,
      dispose = () => {};
    info("Đang mở trang…");
    async function render() {
      const data = await get<ArrayBuffer>(hash);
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
        viewport = sheet.getViewport({ scale: 2 * z });
      el.width = viewport.width;
      el.height = viewport.height;
      await sheet.render({ canvas: el, viewport }).promise;
      if (!stopped) info("");
    }
    render().catch(() => {
      if (!stopped) info("Không đọc được slide. Hãy chọn lại tệp.");
    });
    return () => {
      stopped = true;
      dispose();
    };
  }, [hash, p, z, ver]);
  return (
    <Dialog title={"Chương " + c + " · Trang " + p} close={close} side>
      <small>{name}</small>
      <div className="row wrap">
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
            const v = Math.min(count, Math.max(1, Math.floor(+e.target.value)));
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
      {msg && <p role="status">{msg}</p>}
      <div style={{ overflow: "auto" }}>
        <canvas hidden={!!msg} ref={canvas} style={{ width: z * 100 + "%" }} />
      </div>
      <div className="callout">
        Ghi nhớ từ trang {source.page}
        <p>{source.summary}</p>
      </div>
      <Upload
        hash={hash}
        label="Chọn tệp PDF"
        onLoad={async (data) => {
          await set(hash, data);
          reload(ver + 1);
        }}
      />
      <button className="primary" onClick={close}>
        Quay lại
      </button>
    </Dialog>
  );
}
