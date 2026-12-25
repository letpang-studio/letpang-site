"use client";

import {useEffect,useState} from "react";
import Image from "next/image";
import s from "./image-stats.module.css";

type Item={id:number;text:string;name:string;n:number;thumb?:string};
type Traffic={day:string;kind:"history"|"file"|"catalog";ok:number;cached:number};
type Play={day:string;active:number;preliminary:number;checked:string};
type Stats={today:string;since:string;traffic:Traffic[]|null;saves:{items:Item[];partial:boolean}|null;play:Play[]|null};
const fmt=(n:number)=>n.toLocaleString("ko-KR");
const short=(d:string)=>d.slice(5).replace("-","/");
const playUrl="https://play.google.com/console/u/0/developers/4717592686217505877/app/4972624078752840436/statistics?metrics=ENGAGEMENT_DAILY_ACTIVE_USERS-ACQUISITION_UNSPECIFIED-UNIQUE-PER_INTERVAL-DAY&dimension=COUNTRY";
const endpoint="https://gachapop-metrics.dasi-pet-worker.workers.dev/admin/images";

function TrafficChart({rows}:{rows:Traffic[]}){
  const byDay=new Map<string,{ok:number;cached:number;files:number;catalog:number;history:number}>();
  for(const r of rows){
    const d=byDay.get(r.day)??{ok:0,cached:0,files:0,catalog:0,history:0};
    d.ok+=r.ok;d.cached+=r.cached;
    if(r.kind==="file")d.files+=r.ok;
    else d[r.kind]+=r.ok;
    byDay.set(r.day,d);
  }
  const data=Array.from(byDay);
  const max=Math.max(1,...data.map(([,v])=>v.ok));
  return <>
    <h3>이미지 서버 · 일별 응답</h3>
    {!data.length&&<p>최근 30일간 수신한 기록이 없어요.</p>}
    {data.map(([day,v])=><div className={s.bar} key={day}>
      <time dateTime={day}>{short(day)}</time>
      <div><i style={{width:(100*v.ok/max)+"%"}}/></div>
      <b>{fmt(v.ok)}건</b>
    </div>)}
    <p>이미지와 목록을 정상 전송한 횟수예요. 한 화면에서도 여러 번 요청할 수 있어요. 캐시 확인 응답은 제외했어요.</p>
    {!!data.length&&<details className={s.more}><summary>파일 · 목록 · 캐시 세부 내역</summary>
      <div className={s.scroll}><table><thead><tr>{["날짜","이미지","목록","구분 전","캐시 확인"].map(x=><th key={x}>{x}</th>)}</tr></thead>
      <tbody>{data.map(([day,v])=><tr key={day}><td>{short(day)}</td><td>{day<"2026-12-25"?"—":fmt(v.files)}</td><td>{day<"2026-12-25"?"—":fmt(v.catalog)}</td><td>{fmt(v.history)}</td><td>{fmt(v.cached)}</td></tr>)}</tbody></table></div>
      <p>12월 25일 집계 전환 전에는 이미지와 목록을 합산했어요. 서버 점검 요청도 포함돼요.</p>
    </details>}
  </>
}

function Gallery({items}:{items:Item[]}){
  const [all,expand]=useState(false);
  return <>
    <ol className={s.ranks}>{items.slice(0,all?items.length:6).map(item=>
      <li key={item.id}>
        <span className={s.rank}>{items.findIndex(x=>x.n===item.n)+1}위</span>
        {item.thumb?<Image unoptimized src={"data:image/webp;base64,"+item.thumb} width={58} height={58} alt=""/>:<span className={s.empty}>#{item.id}</span>}
        <div><b>{item.text}</b><small>{item.name}</small></div><strong>{fmt(item.n)}회</strong>
      </li>)}</ol>
    {items.length>6&&<button className={s.expand} type="button" aria-expanded={all} onClick={()=>expand(!all)}>{all?"접기":"저장된 "+fmt(items.length)+"종 모두 보기"}</button>}
  </>
}

function Panel({data}:{data:Stats}){
  const {saves,traffic,today,play}=data;
  const n=saves?.items.reduce((v,i)=>v+i.n,0);
  const latest=play?.[0];
  const now=traffic?.filter(r=>r.day===today);
  return <>
    <div className={s.tiles}>
      <div>최근 30일 저장<strong>{n===undefined?"조회 실패":fmt(n)+"회"}</strong><small>{saves?fmt(saves.items.length)+"종 · "+short(data.since)+"~"+short(today):"순위 서버 확인 필요"}</small></div>
      <div>오늘 이미지 서버<strong>{!now?"조회 실패":!now.length?"미수신":fmt(now.reduce((v,r)=>v+r.ok,0))+"건"}</strong><small>{short(today)} · 목록 포함</small></div>
      <div>Android 일일 사용자<strong>{latest?fmt(latest.active)+"명":"자료 없음"}</strong><small>{latest&&short(latest.day)+(latest.preliminary?" · 잠정치":" · Play 기준")}</small></div>
    </div>
    {saves?.partial&&<p role="alert">일부 저장 서버만 응답했어요. 실제 합계보다 적을 수 있어요.</p>}
    <h3>가장 많이 저장한 이모티콘</h3>
    <p>기본 이모티콘의 저장 성공 횟수예요. 통계 공유 설정과 별도로 집계하며 순위 반영에 최대 2분 걸려요.</p>
    {!saves?<p role="alert">저장 순위를 가져오지 못했어요.</p>:saves.items.length?<Gallery items={saves.items}/>:<p>최근 30일 저장 기록이 없어요.</p>}
    {traffic?<TrafficChart rows={traffic}/>:<p role="alert">이미지 서버 응답 합계를 가져오지 못했어요.</p>}
    <details className={s.more}><summary>Google Play 일별 사용자 수</summary>
      {latest&&<p>{latest.checked}에 확인한 자료예요. 이 표는 자동 갱신되지 않아요.</p>}
      {play?.map(r=><div className={s.day} key={r.day}><span>{r.day}</span><b>{fmt(r.active)}명 {r.preliminary?"(잠정)":""}</b></div>)}
      <a href={playUrl} target="_blank" rel="noopener noreferrer">Play Console 최신 통계 열기 ↗</a>
    </details>
  </>
}

export function ImageStats({token}:{token:string}){
  const [seq,refresh]=useState(0);
  const [loaded,setLoaded]=useState<{seq:number;token:string;data?:Stats;message:string}>();
  const current=loaded?.token===token&&loaded.seq===seq?loaded:undefined;
  useEffect(()=>{
    const ctrl=new AbortController();
    async function load(){
      try{
        const res=await fetch(endpoint,{headers:{Authorization:"Bearer "+token},cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",signal:AbortSignal.any([ctrl.signal,AbortSignal.timeout(16000)])});
        if(!res.ok)throw new Error(String(res.status));
        const data:Stats=await res.json();
        if(!data?.today || (data.saves&&!Array.isArray(data.saves.items)) || (data.traffic&&!Array.isArray(data.traffic)) || (data.play&&!Array.isArray(data.play)))throw new Error();
        if(!ctrl.signal.aborted)setLoaded({seq,token,data,message:new Date().toLocaleTimeString("ko-KR",{timeZone:"Asia/Seoul"})+" 조회 · 한국 시간"});
      }catch(e){
        if(!ctrl.signal.aborted)setLoaded({seq,token,message:e instanceof Error&&["401","403"].includes(e.message)?"운영자 로그인을 확인해 주세요.":"이미지 통계를 가져오지 못했어요. 잠시 후 다시 시도해 주세요."});
      }
    }
    void load();
    return ()=>ctrl.abort();
  },[seq,token]);
  return <section className={s.box} aria-label="이미지 통계">
    <div className={s.head}><div><h3>이미지 통계</h3><small role={current&&!current.data?"alert":"status"}>{current?.message??"이미지 통계 조회 중…"}</small></div>
      <button type="button" disabled={!current} onClick={()=>refresh(n=>n+1)}>이미지 통계 새로고침</button></div>
    {current?.data&&<Panel data={current.data}/>}
  </section>
}
