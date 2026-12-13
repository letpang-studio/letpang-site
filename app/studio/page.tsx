import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "@/components/StudioAbout.module.css";

export const metadata = {
  alternates: { canonical: "/studio" },
  title: "스튜디오 소개",
  description: "렛팡은 '같이 놀자, 팡!' 하고 부르는 말입니다. 작고 따뜻한 게임을 만듭니다.",
};

// 로고의 별을 테두리만 남긴 모양
const Star = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-1 -1 26 26" aria-hidden="true">
    <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
  </svg>
);

const VALUES: [string, string][] = [
  ["작게", "한 손에, 잠깐의 틈에 들어오도록."],
  ["따뜻하게", "이기는 것보다 기분 좋게 끝나도록."],
  ["같이", "혼자 해도 누군가가 떠오르도록."],
];

export default function StudioPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Image src="/art/letpang-end-frame.webp" alt="말랑한 색색 글자로 빚은 letpang 로고" width={1024} height={1024} priority className={styles.art} />
      </section>

      <section className={styles.body}>
        <Star className={styles.mark} />
        <h1>같이 놀자, 팡!</h1>
        <p className={styles.lead}>렛팡은 <b>Let Pang</b>, &lsquo;같이 놀자, 팡!&rsquo; 하고 친구를 부르는 말입니다.</p>
        <p>렛팡 스튜디오는 작고 따뜻한 게임을 만듭니다. 잠깐 쉬고, 조금 배우고, 누군가와 같이 웃을 수 있는 게임을요.</p>
        <p>오래 붙잡아 두는 게임보다 문득 다시 꺼내 보고 싶은 게임을 만들고 싶습니다.</p>

        <ul className={styles.values}>
          {VALUES.map(([name, text]) => (
            <li key={name}><Star /><strong>{name}</strong><span>{text}</span></li>
          ))}
        </ul>

        <nav className={styles.links}>
          <Link href="/games">게임 보러 가기</Link>
          <Link href="/about">세계관</Link>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </nav>
      </section>

      <p className={styles.outline} aria-hidden="true">letpang<Star /></p>
    </div>
  );
}
