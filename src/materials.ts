import { get, set } from "idb-keyval";
import { course } from "./course";
import { reviews, type Original } from "./review";

const mode =
  import.meta.env.MODE === "manual"
    ? "manual"
    : import.meta.env.VITE_MATERIALS || "all";
export const sharedSlides = mode === "all" || mode === "slides";
export const sharedQuestions = mode === "all" || mode === "questions";
const base = "/materials/ktct-v2/";
const questionsHash =
  "6d8f18d47829973f888920477675d409ba3b8eb2afd9456c52ea6ec92e724cbf";
export const manifestHash =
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
async function downloadBank() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(
      base + "questions.json?v=" + questionsHash.slice(0, 12),
      { signal: controller.signal },
    );
    if (!res.ok) throw new Error("Không tải được câu hỏi.");
    return verifyBytes(await res.arrayBuffer(), questionsHash);
  } finally {
    clearTimeout(timer);
  }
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
  const result = data ?? (await downloadBank());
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
// Page hashes are verified before publishing. The browser can display each image directly.
export function slideUrl(chapter: number, page: number, attempt: number) {
  return (
    base + chapter + "/" + page + ".webp" + (attempt ? "?retry=" + attempt : "")
  );
}
