import { notFound } from "next/navigation";
import GameDetailPage from "@/components/GameDetailPage";
import { findGamePage, gamePageMetadata, gamePages } from "@/lib/gamePages";

export const dynamicParams = false;
// 가챠팝, 한글팝, Color Sense는 서랍 연출 페이지(app/games/gachapop, hangulpop, color-sense)가 따로 있다
export function generateStaticParams() { return gamePages.filter(({ slug }) => slug !== "gachapop" && slug !== "hangulpop" && slug !== "color-sense").map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  return page ? gamePageMetadata(page) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  if (!page) notFound();
  return <GameDetailPage page={page} />;
}
