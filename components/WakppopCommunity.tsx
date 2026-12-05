"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { WakppopLocale } from "@/lib/wakppop";
import config from "@/lib/wakppop-community-config.json";
import styles from "./WakppopCommunity.module.css";

type Post = { slug: string; title: Record<string,string>; body: Record<string,string>; created_at:string };
type Comment = { id:string; topic:string; nickname:string; category:string; body:string; reply:string|null; created_at:string };
const copy = {
 ko: { title:"왁뿌팝 이야기", lead:"새로운 장난감과 업데이트 소식을 전해요.", requests:"어떤 장난감을 만나고 싶나요?", hint:"왁뿌볼·말랑이·슬라임의 모양, 색, 듣고 싶은 소리를 알려주세요.", nickname:"닉네임", category:"장난감 종류", body:"제안 또는 댓글", placeholder:"예: 투명한 복숭아 말랑이에 작은 별이 들어 있으면 좋겠어요.", submit:"승인 요청하기", sending:"보내는 중…", approved:"공개된 이야기", empty:"아직 공개된 댓글이 없어요. 첫 아이디어를 남겨주세요.", consent:"닉네임과 글은 관리자 승인 후 공개됩니다. 연락처·개인정보·외부 링크는 쓰지 마세요. 게시판 운영을 위해 글이 Supabase에 저장됩니다.", checkbox:"위 공개·저장 안내를 확인했어요.", success:"글을 받았어요. 관리자 확인 후 공개됩니다.", error:"보내지 못했어요. 입력을 확인하고 잠시 후 다시 시도해 주세요.", loadError:"게시판을 불러오지 못했어요.", retry:"다시 불러오기", general:"장난감 요청", topic:"어디에 남길까요?", reply:"렛팡 스튜디오 답글", categories:["왁뿌볼","말랑이","슬라임","키캡","기타"], noPromise:"모든 제안의 제작을 약속드리지는 않지만 다음 장난감 기획에 참고할게요." },
 en: { title:"Wakppop stories", lead:"News about toys and updates.", requests:"What would you like to play with?", hint:"Tell us the shapes, colors and sounds you imagine for wax balls, squishies or slime.", nickname:"Nickname", category:"Toy type", body:"Your idea or comment", placeholder:"For example: a clear peach squishy with tiny stars inside.", submit:"Send for approval", sending:"Sending…", approved:"Community ideas", empty:"No published comments yet. Share the first idea.", consent:"Your nickname and message become public after approval. Do not include contact details, personal information or external links. Messages are stored in Supabase to operate this board.", checkbox:"I understand the publication and storage notice.", success:"Thank you! Your message is waiting for approval.", error:"We could not send this. Check your message and try again later.", loadError:"The board could not be loaded.", retry:"Retry", general:"Toy requests", topic:"Where to post", reply:"Reply from Letpang Studio", categories:["Wax ball","Squishy","Slime","Keycap","Other"], noPromise:"We cannot promise every idea, but suggestions help us plan future toys." },
 ja: { title:"ワップポップのお話", lead:"おもちゃやアップデートのお知らせをお届けします。", requests:"どんなおもちゃで遊びたい？", hint:"ワックスボール・スクイーズ・スライムの形、色、聴きたい音を教えてください。", nickname:"ニックネーム", category:"おもちゃの種類", body:"アイデア・コメント", placeholder:"例：小さな星が入った透明な桃のスクイーズ。", submit:"承認を依頼する", sending:"送信中…", approved:"みんなのアイデア", empty:"公開されたコメントはまだありません。最初のアイデアをどうぞ。", consent:"ニックネームと文章は管理者の承認後に公開されます。連絡先・個人情報・外部リンクは書かないでください。掲示板の運営のため、投稿はSupabaseに保存されます。", checkbox:"公開と保存について確認しました。", success:"受け付けました。管理者の確認後に公開されます。", error:"送信できませんでした。入力を確認し、しばらくしてからお試しください。", loadError:"掲示板を読み込めませんでした。", retry:"再読み込み", general:"おもちゃリクエスト", topic:"投稿先", reply:"レットパンスタジオからの返信", categories:["ワックスボール","スクイーズ","スライム","キーキャップ","その他"], noPromise:"すべてのご提案の実現はお約束できませんが、今後の企画に役立てます。" },
};
const categories=["wax","squishy","slime","keycap","other"];
const headers={apikey:config.key,"Content-Type":"application/json"};
async function fetchBoard(signal?:AbortSignal) {
 const [posts,comments]=await Promise.all([
  fetch(`${config.url}/rest/v1/wakppop_posts?select=slug,title,body,created_at&order=created_at.desc&limit=20`,{headers,signal}),
  fetch(`${config.url}/rest/v1/wakppop_comments?select=id,topic,nickname,category,body,reply,created_at&order=created_at.desc&limit=50`,{headers,signal}),
 ]);
 if(!posts.ok||!comments.ok) throw new Error("LOAD_FAILED");
 return {posts:await posts.json() as Post[], comments:await comments.json() as Comment[]};
}
export default function WakppopCommunity({locale}:{locale:WakppopLocale}) {
 const t=copy[locale];
 const [posts,setPosts]=useState<Post[]>([]); const [comments,setComments]=useState<Comment[]>([]);
 const [loadError,setLoadError]=useState(false); const [loading,setLoading]=useState(true); const [reload,setReload]=useState(0);
 const [topic,setTopic]=useState("requests");
 const [sending,setSending]=useState(false); const [result,setResult]=useState<"success"|"error"|null>(null);
 useEffect(()=>{const controller=new AbortController();fetchBoard(controller.signal).then(data=>{setPosts(data.posts);setComments(data.comments);}).catch(error=>{if(error.name!=="AbortError")setLoadError(true);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[reload]);
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();if(sending)return;const form=event.currentTarget;const data=new FormData(form);if(data.get("website"))return;
  setSending(true);setResult(null);
  try {const response=await fetch(`${config.url}/rest/v1/rpc/submit_wakppop_comment`,{method:"POST",headers,body:JSON.stringify({p_nickname:String(data.get("nickname")||"").trim(),p_category:data.get("category"),p_body:String(data.get("body")||"").trim(),p_locale:locale,p_topic:data.get("topic")})});if(!response.ok)throw new Error("SUBMIT_FAILED");form.reset();setTopic("requests");setResult("success");}catch{setResult("error");}finally{setSending(false);}
 }
 return <section id="community" className={styles.community} aria-labelledby="community-title">
  <header><p className={styles.eyebrow}>WAKPPOP COMMUNITY</p><h2 id="community-title">{t.title}</h2><p>{t.lead}</p></header>
  {loading?<p role="status">{locale==="ko"?"불러오는 중…":locale==="ja"?"読み込み中…":"Loading…"}</p>:null}
  {loadError?<p role="alert">{t.loadError} <button type="button" onClick={()=>{setLoading(true);setLoadError(false);setReload(value=>value+1);}}>{t.retry}</button></p>:null}
  <div className={styles.posts}>{posts.map(post=><article key={post.slug} id={`story-${post.slug}`}><time dateTime={post.created_at}>{new Date(post.created_at).toLocaleDateString(locale==="ko"?"ko-KR":locale==="ja"?"ja-JP":"en-US",{timeZone:"Asia/Seoul"})}</time><h3>{post.title[locale]||post.title.ko}</h3><p className={styles.body}>{post.body[locale]||post.body.ko}</p><a href="#request-form" onClick={()=>setTopic(post.slug)}>{t.body} →</a></article>)}</div>
  <div className={styles.requestGrid}><div><h3>{t.requests}</h3><p>{t.hint}</p><p className={styles.note}>{t.noPromise}</p><h4>{t.approved}</h4>{!loading&&!loadError&&comments.length===0?<p className={styles.note}>{t.empty}</p>:null}<div className={styles.comments}>{comments.map(comment=><article key={comment.id}><header><strong>{comment.nickname}</strong><span>{t.categories[categories.indexOf(comment.category)]}</span></header>{comment.topic!=="requests"?<p className={styles.note}>{posts.find(post=>post.slug===comment.topic)?.title[locale]||comment.topic}</p>:null}<p className={styles.body}>{comment.body}</p>{comment.reply?<blockquote><strong>{t.reply}</strong><p>{comment.reply}</p></blockquote>:null}</article>)}</div></div>
  <form id="request-form" className={styles.form} onSubmit={submit}><label>{t.nickname}<input name="nickname" autoComplete="nickname" required minLength={2} maxLength={24}/></label><label>{t.topic}<select name="topic" value={topic} onChange={event=>setTopic(event.target.value)}><option value="requests">{t.general}</option>{posts.map(post=><option key={post.slug} value={post.slug}>{post.title[locale]||post.title.ko}</option>)}</select></label><label>{t.category}<select name="category">{categories.map((value,index)=><option key={value} value={value}>{t.categories[index]}</option>)}</select></label><label>{t.body}<textarea name="body" required minLength={5} maxLength={1000} rows={5} placeholder={t.placeholder}/></label><label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><p className={styles.note}>{t.consent}</p><label className={styles.consent}><input type="checkbox" required/>{t.checkbox}</label><button type="submit" disabled={sending||loadError||loading}>{sending?t.sending:t.submit}</button><p role="status" aria-live="polite">{result?t[result]:""}</p></form></div>
  <footer className={styles.management}><a href="https://supabase.com/dashboard/project/zwjecfhatrcgbzkzkwzv/editor" target="_blank" rel="noopener noreferrer">{locale==="ko"?"게시판 관리 · 운영자 로그인":locale==="ja"?"管理者ログイン":"Board management · Admin sign-in"}</a><a href={`mailto:hello@letpang.com?subject=Wakppop%20community`}>{locale==="ko"?"글 삭제·문의":locale==="ja"?"投稿の削除・お問い合わせ":"Removal requests & support"}</a></footer>
 </section>;
}
