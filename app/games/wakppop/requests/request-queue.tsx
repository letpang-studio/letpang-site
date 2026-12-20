"use client";

import { Usage } from "../../gachapop/requests/usage";
import Link from "next/link";
import { createClient, type Session } from "@supabase/supabase-js";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./requests.module.css";

const boards = { ko: "한국어", ja: "일본어", en: "영어" } as const;
type Board = keyof typeof boards;

const categories = { friend: "친구", series: "시리즈", sticker: "이모티콘", scene: "스티커북", wax: "왁뿌볼", squishy: "말랑이", slime: "슬라임", keycap: "키캡" };
const timestamp = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});

type Request = {
  id: string;
  board?: Board;
  category: keyof typeof categories;
  title: string;
  description: string;
  created_at: string;
  vote_ends_at?: string;
  hearts?: number;
  reports?: number;
};
type Queue = {
  total: number;
  requests: Request[];
  candidates?: Request[];
  in_production?: Request[];
  hidden_requests?: Request[];
  voting?: Request[];
  released?: Request[];
};
type Decision = "open" | "hidden" | "making" | "released" | "restore";
const decisionLabels: Record<Decision, string> = {
  open: "공개 승인",
  hidden: "숨기기",
  making: "제작 중으로 옮기기",
  released: "출시 완료로 옮기기",
  restore: "다시 승인",
};
const decisionNotices: Record<Decision, string> = {
  open: "공개했어요. 앱의 인기 요청에서 하트를 누를 수 있어요.",
  hidden: "요청을 숨겼어요.",
  making: "선정한 요청을 앱의 제작 중 목록에 올렸어요.",
  released: "요청을 앱의 출시 완료 목록에 올렸어요.",
  restore: "다시 공개했어요. 앱의 인기 요청에서 하트를 누를 수 있어요.",
};

function connect() {
  return createClient(
    "https://cjixncqzlcuaknjqxmyf.supabase.co",
    "sb_publishable_938GjGFG2QckwcQkgVteiQ_iUhMF-uH",
    { auth: { flowType: "pkce", storageKey: "wakppop.moderator.auth.v1" } },
  );
}

export default function RequestQueue({ gacha = false }: { gacha?: boolean }) {
  const client = useRef<ReturnType<typeof connect> | null>(null);
  const refreshController = useRef<AbortController | null>(null);
  const busyAction = useRef(false);
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [board, setBoard] = useState<Board>("ko");
  const [queue, setQueue] = useState<{ owner: string; board: Board; data: Queue }>();
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string>();
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    const instance = client.current ??= connect();
    const { data } = instance.auth.onAuthStateChange((event, next) => {
      if (event === "SIGNED_OUT") {
        refreshController.current?.abort();
        setQueue(undefined);
        setSelected(undefined);
        setDenied(false);
        setNotice("");
      }
      if (!gacha && next && event === "SIGNED_IN" && sessionStorage.getItem("returnToGacha") === "yes") {
        sessionStorage.removeItem("returnToGacha");
        window.location.replace("/games/gachapop/requests");
        return;
      }
      setSession(next);
    });
    return () => {
      data.subscription.unsubscribe();
      refreshController.current?.abort();
    };
  }, [gacha]);

  const load = useCallback(async (owner: string, board: Board) => {
    refreshController.current?.abort();
    const controller = new AbortController();
    refreshController.current = controller;
    setLoading(true);
    setDenied(false);
    const instance = client.current!;
    let { data, error } = await instance.rpc(gacha ? "gacha_queue" : "toy_request_moderation_queue_for_board", { p_board: board })
      .abortSignal(controller.signal);
    if (controller.signal.aborted) return;
    if (!gacha && error?.code === "PGRST202") {
      ({ data, error } = await instance.rpc("toy_request_moderation_queue").abortSignal(controller.signal));
      if (!error && data) {
        const shared = data as Queue;
        const inBoard = (requests: Request[] = []) => requests.filter(request => (request.board ?? "ko") === board);
        const requests = inBoard(shared.requests);
        data = {
          total: requests.length,
          requests,
          candidates: inBoard(shared.candidates),
          in_production: inBoard(shared.in_production),
          hidden_requests: inBoard(shared.hidden_requests),
        };
      }
    }
    if (controller.signal.aborted) return;
    setLoading(false);
    if (error) {
      if (error.code === "42501") {
        setQueue(undefined);
        setDenied(true);
      } else {
        setNotice("요청을 불러오지 못했어요. 다시 시도해 주세요.");
      }
      return;
    }
    setQueue({ owner, board, data: data as Queue });
  }, [gacha]);

  const owner = session?.user.id;
  useEffect(() => {
    if (owner) void load(owner, board);
  }, [owner, board, load]);

  async function login() {
    setNotice("");
    if (gacha) sessionStorage.setItem("returnToGacha", "yes");
    else sessionStorage.removeItem("returnToGacha");
    const { error } = await client.current!.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/games/wakppop/requests",
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) setNotice("Google 로그인을 시작하지 못했어요. 다시 눌러 주세요.");
  }

  async function logout() {
    const { error } = await client.current!.auth.signOut({ scope: "local" });
    if (error) setNotice("로그아웃하지 못했어요. 잠시 후 다시 시도해 주세요.");
  }

  async function moderate(id: string, status: Decision) {
    if (!owner || busyAction.current) return;
    busyAction.current = true;
    setSelected(id);
    setNotice("");
    try {
      const { data, error } = await client.current!.rpc(gacha ? "gacha_moderate" : "toy_request_moderate", {
        p_id: id,
        p_status: status === "restore" ? "open" : status,
      });
      if (error) {
        setNotice(error.code === "42501" ? "이 계정에는 승인 권한이 없어요." : "저장하지 못했어요. 다시 시도해 주세요.");
        if (error.code === "42501") await load(owner, board);
        return;
      }
      setQueue(previous => previous?.owner === owner && previous.board === board ? {
        owner,
        board,
        data: {
          ...previous.data,
          total: Math.max(0, previous.data.total - (previous.data.requests.some(request => request.id === id) ? 1 : 0)),
          requests: previous.data.requests.filter(request => request.id !== id),
          candidates: previous.data.candidates?.filter(request => request.id !== id),
          in_production: previous.data.in_production?.filter(request => request.id !== id),
          hidden_requests: previous.data.hidden_requests?.filter(request => request.id !== id),
        },
      } : previous);
      setNotice(!data ? "이미 처리됐거나 아직 상태를 바꿀 수 없는 요청이에요." : decisionNotices[status]);
      await load(owner, board);
    } finally {
      busyAction.current = false;
      setSelected(undefined);
    }
  }

  const list = queue?.owner === owner && queue?.board === board ? queue.data : undefined;
  const sections: { title: string; requests: Request[]; decisions: Decision[]; empty: string; collapsible?: boolean }[] = list ? [
    { title: "확인 대기", requests: list.requests, decisions: ["hidden", "open"], empty: "확인할 요청이 없어요." },
    { title: "마감된 요청", requests: list.candidates ?? [], decisions: ["making"], empty: "마감 후 제작을 검토할 요청이 여기에 표시돼요." },
    { title: "제작 중", requests: list.in_production ?? [], decisions: ["released"], empty: "제작 중인 요청이 없어요." },
    { title: "숨긴 요청", requests: list.hidden_requests ?? [], decisions: ["restore"], empty: "숨긴 요청이 없어요.", collapsible: true },
  ] : [];

  if (gacha && list) {
    sections.splice(1, 0, {title: "투표 중", requests: list.voting ?? [], decisions: ["hidden"], empty: "투표 중인 요청이 없어요."});
    sections.splice(4, 0, {title: "출시 완료", requests: list.released ?? [], decisions: ["hidden"], empty: "출시 완료된 요청이 없어요."});
    for (const section of sections) {
      if (section.decisions.includes("making") || section.decisions.includes("released")) section.decisions.unshift("hidden");
    }
  }

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <div>
          <p className={styles.brand}>{gacha ? "가챠팝" : "왁뿌팝"}</p>
          <h1>{gacha ? "이용 통계 · 요청 관리" : "장난감 요청 관리"}</h1>
          <Link href={gacha ? "/games/wakppop/requests" : "/games/gachapop/requests"}>{gacha ? "왁뿌팝" : "가챠팝"} 요청 관리로 이동 ›</Link>
        </div>
        {session && <button className={styles.secondary} type="button" disabled={!!selected} onClick={() => void logout()}>로그아웃</button>}
      </header>
      {gacha && session && !denied && queue?.owner === session.user.id && <Usage key={session.user.id} token={session.access_token} />}
      <p className={styles.notice} role="status">{notice}</p>
      {session === undefined ? <section className={styles.card}>접속을 확인하고 있어요.</section> : !session ? (
        <section className={styles.card}>
          <h2>운영자 로그인</h2>
          <p>승인 권한을 받은 Google 계정으로 로그인해 주세요.</p>
          <button className={styles.primary} type="button" onClick={() => void login()}>Google로 로그인</button>
        </section>
      ) : denied ? (
        <section className={styles.card}>
          <h2>승인 권한이 없는 계정이에요</h2>
          <p>운영 권한을 받은 Google 계정으로 다시 로그인해 주세요.</p>
          <button className={styles.secondary} type="button" onClick={() => void logout()}>다른 계정으로 로그인</button>
        </section>
      ) : (
        <section aria-labelledby="queue-heading">
          <div className={styles.boardTabs} role="group" aria-label="요청 언어">
            {(Object.keys(boards) as Board[]).filter(key => gacha || key !== "en").map(language => (
              <button key={language} type="button" aria-pressed={board === language} disabled={!!selected} onClick={() => {
                if (language === board) return;
                refreshController.current?.abort();
                setNotice("");
                setLoading(true);
                setBoard(language);
              }}>{boards[language]}</button>
            ))}
          </div>
          <div className={styles.queueBar}>
            <h2 id="queue-heading">{boards[board]} 요청 목록</h2>
            <button className={styles.secondary} type="button" disabled={loading || !!selected} onClick={() => owner && void load(owner, board)}>새로고침</button>
          </div>
          <div key={board} aria-busy={loading}>
          {!list ? <p className={styles.empty}>{loading ? "요청을 불러오는 중이에요." : "대기 목록을 새로고침해 주세요."}</p>
            : sections.map(section => {
            const content = section.requests.length === 0 ? <p className={styles.empty}>{section.empty}</p> :
              <ul className={styles.list}>{section.requests.map(request => (
              <li className={styles.card} key={request.id}>
                <div className={styles.meta}>
                  <span>{categories[request.category]}{request.reports ? ` · 신고 ${request.reports}건` : ""}{request.hearts !== undefined && ` · 하트 ${request.hearts}개`}</span>
                  <time dateTime={request.vote_ends_at ?? request.created_at}>{timestamp.format(new Date(request.vote_ends_at ?? request.created_at))}{request.vote_ends_at && " 마감"}</time>
                </div>
                <h4 lang={board}>{request.title}</h4>
                {request.description && <p className={styles.description} lang={board}>{request.description}</p>}
                <div className={styles.actions}>
                  {section.decisions.map(decision => (
                    <button key={decision} className={decision === "hidden" ? styles.secondary : styles.primary} type="button" disabled={!!selected} onClick={() => void moderate(request.id, decision)}>
                      {selected === request.id ? "처리 중…" : decisionLabels[decision]}
                    </button>
                  ))}
                </div>
              </li>
            ))}</ul>;
            return section.collapsible ? (
              <details key={section.title} className={styles.hiddenRequests}>
                <summary>
                  <span>{section.title}<span className={styles.count}>{section.requests.length}건</span></span>
                  <span className={styles.chevron} aria-hidden="true" />
                </summary>
                {content}
              </details>
            ) : (
              <section key={section.title} aria-label={section.title}>
                <h3>{section.title}{section.title === "확인 대기" && <span className={styles.count}>{list.total}건</span>}</h3>
                {content}
              </section>
            );
          })}
          </div>
        </section>
      )}
    </main>
  );
}
