import { get, set } from "idb-keyval";
import { course } from "./course";
import { reviews, type Original } from "./review";

const mode = import.meta.env.VITE_MATERIALS;
export const sharedSlides = mode === "all" || mode === "slides";
export const sharedQuestions = mode === "all" || mode === "questions";
const base = "/materials/ktct-v2/";
const questionsHash =
  "d8ef682fa019b3bca3f28aa71d98fbf1d3e4ee6d4e5b443537d6f90f516fd8dc";
const manifestHash =
  "94504f14aac616497decb3481c497d12b5f664d70a32a826ebba3e1e7e279b2c";

export async function verifyBytes(data: ArrayBuffer, hash: string) {
  const digest = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", data)),
  )
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");
  if (digest !== hash)
    throw new Error("Nội dung không khớp phiên bản đã đối chiếu.");
  return data;
}
async function download(path: string, hash: string, signal?: AbortSignal) {
  const res = await fetch(base + path, {
    signal: signal
      ? AbortSignal.any([signal, AbortSignal.timeout(12000)])
      : AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("Không tải được học liệu.");
  return verifyBytes(await res.arrayBuffer(), hash);
}
const parse = (data: ArrayBuffer) => JSON.parse(new TextDecoder().decode(data));
export async function readBank(): Promise<Original[]> {
  const local = await get<Original[]>(course.hash).catch(() => undefined);
  if (local?.length) return local;
  if (!sharedQuestions) return [];
  const cached = await get<ArrayBuffer>(questionsHash).catch(() => undefined);
  const data = cached
    ? await verifyBytes(cached, questionsHash).catch(() => null)
    : null;
  const result = data ?? (await download("questions.json", questionsHash));
  const qs: Original[] = parse(result);
  const checked = reviews.filter((r) => r.status === "checked");
  if (
    qs.length !== checked.length ||
    !checked.every(
      (r, i) => r.number === qs[i].number && qs[i].choices[r.answer],
    )
  )
    throw new Error("Ngân hàng câu hỏi chưa đồng bộ.");
  if (!data) await set(questionsHash, result).catch(() => {});
  return qs;
}
let manifest: Record<string, string> | undefined;
export async function slideUrl(
  chapter: number,
  page: number,
  signal: AbortSignal,
) {
  const path = chapter + "/" + page + ".webp";
  const files = (manifest ??= parse(
    await download("slides.json", manifestHash, signal),
  ));
  if (!files[path]) throw new Error("Chưa có trang này.");
  const data = await download(path, files[path], signal);
  return URL.createObjectURL(new Blob([data], { type: "image/webp" }));
}
