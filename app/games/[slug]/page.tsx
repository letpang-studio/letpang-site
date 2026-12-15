import { notFound } from "next/navigation";
import GameDetailPage from "@/components/GameDetailPage";
import { findGamePage, gamePageMetadata, gamePages } from "@/lib/gamePages";

export const dynamicParams = false;
// 가챠팝, 한글팝, 일어팝, 한글팝 트래블, Color Sense는 서랍 연출 페이지(app/games/<slug>)가 따로 있다
const DRAWER = ["gachapop", "hangulpop", "japanese-pop", "hangulpop-travel", "color-sense"];
export function generateStaticParams() { return gamePages.filter(({ slug }) => !DRAWER.includes(slug)).map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  return page ? gamePageMetadata(page) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  if (!page) notFound();
  return <GameDetailPage page={page} />;
}
