"use client";

import { useEffect, useState } from "react";
import {ImageStats} from "./image-stats";
import styles from "./usage.module.css";

type Row = {
  day: string; platform: string; app_version: string; build_number: string;
  event: string; cohort: string; currency: string; n: number; amount: number;
};
type Report = { today: string; rows: Row[] };
const screens: Record<string,string> = {
  shop:"뽑기 홈", talk:"이모티콘", arcade:"게임 선택", claw:"인형뽑기", melon:"수박게임",
  sort:"진열장 정리", puzzle:"친구 머지", store:"상점", ruby:"루비 상점", missions:"미션",
  collection:"도감", shelf:"진열장", favorites:"즐겨찾기", book:"스티커북", lab:"합성",
};
const groups = {
  "뽑기와 수집": {draw:"뽑기", dailyDraw:"일일 뽑기", empty:"티켓 소진",checkin:"출석",trade:"교환",choice:"선택",weekly:"주간 보상"},
  "이모티콘": {stickerView:"열기",stickerEdit:"편집",stickerSave:"저장",stickerShare:"공유",stickerAd:"광고",stickerUnlock:"팩 해금"},
  "인형뽑기": {clawStart:"시도",clawWin:"성공",clawMiss:"실패",clawShake:"흔들기",clawTicketAd:"티켓 광고 선택",clawRuby:"루비 이동"},
  "수박게임": {melonEnd:"종료",melonReplay:"다시 하기",melonContinue:"이어하기 광고",melonRuby:"루비 이동"},
  "진열장 정리": {sortEnter:"시작·재개",sortWin:"완료",sortHint:"힌트 광고",sortShuffle:"섞기 광고",sortRuby:"루비 이동"},
  "친구 머지": {round:"종료",mergeClear:"제거 광고",mergeContinue:"이어하기 광고",mergeRuby:"루비 이동"},
  "상점과 광고": {shop:"상점 선택",purchase:"결제",banner:"배너",interstitial:"전면광고",rewardStart:"보상 광고 시도",earned:"보상 지급",rewardSkip:"미완료",adError:"광고 오류",ticket:"티켓",fragment:"조각",sample:"체험",material:"재료",hint:"힌트"},
};
const version = (r:Row)=>r.app_version==="unknown"?"버전 미상":r.app_version+" ("+r.build_number+")";
const fmt=(v:number)=>v.toLocaleString("ko-KR",{maximumFractionDigits:4});
const duration=(v:number)=> v<1000 && v>0?"1초 미만":Math.floor(v/60000)+"분 "+Math.floor(v%60000/1000)+"초";
const ago=(date:string,n:number)=>new Date(Date.parse(date)-86400000*n).toISOString().slice(0,10);

const searchReport="https://supabase.com/dashboard/project/zwjecfhatrcgbzkzkwzv/editor/17955?schema=public";
const missedSearches=searchReport+"&"+new URLSearchParams({sort:"결과 없음:desc",filter:"결과 없음:gt:0"});

type Result = {report:Report;checked:string} | {error:string};

async function loadUsage(token:string, signal:AbortSignal):Promise<Result>{
  for(let attempt=0;attempt<2;attempt++){
    try{
      const res=await fetch("https://gachapop-metrics.dasi-pet-worker.workers.dev/admin/usage",{
        headers:{Authorization:"Bearer "+token},redirect:"error",cache:"no-store",
        credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),
      });
      if(res.status===401)return {error:"로그인이 만료됐어요. 로그아웃 후 다시 로그인해 주세요."};
      if(res.status===403)return {error:"이 계정에 가챠팝 통계 조회 권한이 없어요."};
      if(res.status===429)return {error:"조회 요청이 많아요. 1분 후 다시 시도해 주세요."};
      if(!res.ok){
        if(res.status>=500 && !attempt)continue;
        return {error:"통계 서버에서 조회에 실패했어요 ("+res.status+"). 잠시 후 다시 시도해 주세요."};
      }
      const report:Report=await res.json();
      if(!/^\d{4}-\d{2}-\d{2}$/.test(report?.today)||!Number.isFinite(Date.parse(report.today))||
        !Array.isArray(report.rows)||!report.rows.every(r=>r&&typeof r.event==="string"&&typeof r.day==="string"&&Number.isFinite(r.n)&&Number.isFinite(r.amount))){
        return {error:"받은 통계의 형식을 확인할 수 없어요. 관리자에게 알려 주세요."};
      }
      return {report,checked:new Date().toLocaleTimeString("ko-KR",{timeZone:"Asia/Seoul"})};
    }catch{
      if(signal.aborted)break;
    }
  }
  return {error:"통계 서버에 연결하지 못했어요. 인터넷 연결을 확인한 뒤 다시 시도해 주세요."};
}

export function Usage({token}:{token:string}){
  const [reload,refresh]=useState(0);
  const [loaded,setLoaded]=useState<{token:string;reload:number;result:Result}>();
  const result=loaded?.token===token&&loaded.reload===reload?loaded.result:undefined;
  const report=result&&"report" in result?result.report:undefined;
  const [os,platform]=useState("");
  const [build,choose]=useState("");
  const [days,period]=useState(7);
  const [group,cohort]=useState("");
  useEffect(()=>{
    const cancel=new AbortController();
    void loadUsage(token,cancel.signal).then(result=>{
      if(!cancel.signal.aborted)setLoaded({token,reload,result});
    });
    return ()=>cancel.abort();
  },[token,reload]);
  const data=report?.rows??[];
  const today=report?.today??"2000-01-01";
  const since=ago(today,days-1);
  const base=data.filter(r=>(!os||os===r.platform)&&(!group||group===r.cohort));
  const rows=base.filter(r=>(!build||build===version(r))&&r.day>=since);
  const sum=(event:string,day?:string)=>rows.reduce((n,r)=>n+(r.event===event&&(!day||day===r.day)?r.n:0),0);
  const time=(list:Row[])=>list.reduce((n,r)=>n+(r.event.startsWith("time_")?r.amount:0),0);
  const visits=sum("visit");
  const activeDays=Array.from(new Set(rows.map(r=>r.day))).sort().reverse();
  function retention(offset:number){
    // Use completed KST dates. Returning installs might have upgraded.
    if(build)return "전체 버전에서 확인";
    const start=ago(since,offset);
    if(days===1)return "—";
    const total=(e:string,from:string,to:string)=>base.reduce((n,r)=>n+(r.event===e&&r.day>=from&&r.day<to?r.n:0),0);
    const first=start<ago(today,89)?ago(today,89):start;
    const count=total("first",first,ago(today,offset));
    const back=total("d"+offset,ago(first,-offset),today);
    return count&&back<=count?(100*back/count).toFixed(1)+"% ("+back+"/"+count+")":"—";
  }
  const ranked=Object.entries(screens).map(([id,name])=>({name,n:sum("view_"+id),ms:time(rows.filter(r=>r.event==="time_"+id))})).filter(x=>x.n||x.ms).sort((a,b)=>b.ms-a.ms);
  const units=Array.from(new Set(rows.map(r=>r.currency).filter(Boolean))).sort();
  return <details className={styles.report} open>
    <summary>가챠팝 이용 통계</summary>
    <ImageStats token={token}/>
    <div className={styles.search}>
      <h3>이모티콘 검색 기록 · 동의 기기</h3>
      <div className={styles.links}>
        <a href={searchReport} target="_blank" rel="noopener noreferrer">전체 검색 기록 ↗</a>
        <a href={missedSearches} target="_blank" rel="noopener noreferrer">결과 없는 검색 ↗</a>
      </div>
      <p>Supabase 관리자 계정으로 열려요. 등록된 표현은 검색어별로, 미등록 표현은 원문 없이 건수만 집계해요.</p>
    </div>
    <h3>게임 이용 기록 · 동의 기기</h3>
    <p>한국 시간 기준 · 통계 공유에 동의한 기기만 포함해요. 기간과 필터는 게임 이용 기록에만 적용돼요.</p>
    <div className={styles.controls}>
      <select aria-label="기간" value={days} onChange={e=>period(+e.target.value)}>{[1,7,30,90].map(n=><option key={n} value={n}>{n===1?"오늘":"최근 "+n+"일"}</option>)}</select>
      <select aria-label="운영체제" value={os} onChange={e=>{platform(e.target.value);choose("")}}><option value="">전체 OS</option><option value="android">Android</option><option value="ios">iOS</option></select>
      <select aria-label="버전" value={build} onChange={e=>choose(e.target.value)}><option value="">전체 버전</option>{Array.from(new Set(data.filter(r=>!os||r.platform===os).map(version))).map(v=><option key={v}>{v}</option>)}</select>
      <select aria-label="실험 그룹" value={group} onChange={e=>cohort(e.target.value)}><option value="">전체 그룹</option><option value="standard">기본</option><option value="ticket">티켓</option><option value="sample">체험</option></select>
      <button type="button" disabled={!result} onClick={()=>refresh(n=>n+1)}>{!result?"조회 중…":"error" in result?"다시 시도":"새로고침"}</button>
    </div>
    {result&&"error" in result?<p role="alert">{result.error}</p>:!result?<p role="status">통계를 불러오고 있어요.</p>:<>
      <p role="status" className={styles.status}>
        <strong>{since===today?today:since+" ~ "+today}</strong> · {result.checked} 조회 완료<br/>
        {rows.length?<>마지막 기록 <strong>{activeDays[0]}</strong> · 동의한 기기에서 뽑기 {fmt(sum("draw")+sum("dailyDraw"))}회, 저장 {fmt(sum("stickerSave"))}회, 공유 {fmt(sum("stickerShare"))}회가 기록됐어요.</>:
          <>이 조건에 맞는 기록이 없어요. 통계 공유를 켜지 않은 기기의 활동은 표시되지 않아요.</>}
      </p>
      {rows.length>0&&<>
      {rows.some(r=>r.platform==="unknown")&&<p>이전 기록 중 운영체제와 버전 정보가 없는 건은 전체 OS에서만 보여요. ‘—’는 집계할 정보가 부족한 항목이에요.</p>}
      <div className={styles.cards}>{[
        ["오늘 활동 기기",sum("active",today)||"—"],["기간 내 첫 동의",sum("first")],["방문",visits||"—"],["방문당 평균",visits?duration(time(rows)/visits):"—"],
        ["총 체류",visits||time(rows)?duration(time(rows)):"—"],["다음 날 재방문",retention(1)],["7일 뒤 재방문",retention(7)],["결제 건수",sum("purchase")],
      ].map(([key,val])=><div key={key}>{key}<strong>{val}</strong></div>)}</div>
      <p>앱이 다시 화면에 나타나면 새 방문으로 셉니다. 재방문율은 어제까지 관측을 마친 동의 기기 기준입니다. 오늘만 보면 재방문율은 표시하지 않아요. 체류시간과 게임별 상세 기록은 1.4.1부터 제공됩니다.</p>
      {ranked.length>0&&<><h3>어디에서 오래 머물렀나요?</h3>{ranked.map(s=><div className={styles.bar} key={s.name}><span>{s.name}</span><meter aria-label={s.name} min={0} max={ranked[0].ms||1} value={s.ms}/><span>{s.n}회 · {duration(s.ms)}</span></div>)}</>}
      <details className={styles.breakdown}><summary>기능별 이용 횟수와 결제·광고 금액</summary>
      <div className={styles.grid}>{Object.entries(groups).map(([name,items])=><section key={name}><b>{name}</b>{Object.entries(items).map(([id,label])=><div key={id}>{label}<strong>{fmt(sum(id))}</strong></div>)}</section>)}</div>
      <h3>통화별 금액</h3>
      {!units.length&&<p>금액이 포함된 기록이 없어요.</p>}
      {units.map(unit=>{const value=(purchase:boolean)=>fmt(rows.reduce((n,r)=>n+(r.currency===unit&&((r.event==="purchase")===purchase)?r.amount:0),0));return <p key={unit}>{unit} · 결제 {value(true)} · 광고 {value(false)}</p>})}
      </details>
      <h3>일별 추이</h3>
      <div className={styles.table}><table><thead><tr>{["날짜","활동 기기","첫 동의","방문","체류","뽑기","저장","공유","전면광고","결제"].map(label=><th key={label}>{label}</th>)}</tr></thead>
        <tbody>{activeDays.map(d=><tr key={d}>{[d,sum("active",d),sum("first",d),sum("visit",d)||"—",time(rows.filter(r=>r.day===d))?duration(time(rows.filter(r=>r.day===d))):"—",sum("draw",d)+sum("dailyDraw",d),sum("stickerSave",d),sum("stickerShare",d),sum("interstitial",d),sum("purchase",d)].map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div>
      </>}
    </>}
  </details>
}
