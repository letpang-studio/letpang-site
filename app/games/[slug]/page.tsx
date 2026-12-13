import { notFound } from "next/navigation";
import GameDetailPage from "@/components/GameDetailPage";
import { findGamePage, gamePageMetadata, gamePages } from "@/lib/gamePages";

export const dynamicParams = false;
// 가챠팝과 한글팝은 서랍 연출 페이지(app/games/gachapop, app/games/hangulpop)가 따로 있다
export function generateStaticParams() { return gamePages.filter(({ slug }) => slug !== "gachapop" && slug !== "hangulpop").map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  return page ? gamePageMetadata(page) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = findGamePage((await params).slug);
  if (!page) notFound();
  return <GameDetailPage page={page} />;
}
