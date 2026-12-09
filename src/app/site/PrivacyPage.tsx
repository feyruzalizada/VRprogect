import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import { getContent } from "@/content/i18n";
import { privacy, privacyPath } from "@/content/privacy";
import { langHome, langs, type Lang } from "@/i18n/config";

import styles from "./PrivacyPage.module.css";

export function privacyMetadata(lang: Lang): Metadata {
  const p = privacy[lang];
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: privacyPath[lang],
      languages: { ...Object.fromEntries(langs.map((l) => [l, privacyPath[l]])), "x-default": privacyPath.az },
    },
  };
}

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const p = privacy[lang];
  const home = langHome[lang];

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.barInner}>
          <Link href={home} className={styles.logo} aria-label="VR Global Group">
            <span>VR</span>
            <span>Global</span>
            <span>Group</span>
          </Link>
          <nav className={styles.langs} aria-label="Language">
            {langs.map((l) => (
              <Link key={l} href={privacyPath[l]} className={l === lang ? styles.langOn : styles.lang} hrefLang={l}>
                {l.toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <article className={styles.article}>
          <Link href={home} className={styles.back}>
            ← {p.back}
          </Link>
          <h1 className={styles.title}>{p.title}</h1>
          <p className={styles.updated}>{p.updated}</p>
          <p className={styles.intro}>{p.intro}</p>

          {p.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </section>
          ))}
        </article>
      </main>

      <Footer t={getContent(lang).footer} lang={lang} onHome={false} />
    </>
  );
}
