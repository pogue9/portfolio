"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const content = {
  en: {
    langLabel: "Language",
    role: "Computer Science Student",
    intro:
      "I build practical software experiences, from games to academic management tools.",
    studyLabel: "Study",
    studyText: "Student at TED University",
    skillsLabel: "Coding Languages",
    projectsLabel: "Projects",
    projects: [
      {
        title: "Online Stickman Fighting Game",
        description:
          "A browser-based multiplayer fighting game focused on fast controls and dynamic combat.",
      },
      {
        title: "PFE Management Web App",
        description:
          "A web application to organize and manage end-of-study projects (PFE), including workflow and tracking.",
      },
    ],
    badge: "Portfolio",
    cta: "Let us build something strong.",
    photoLabel: "Profile Picture",
  },
  fr: {
    langLabel: "Langue",
    role: "Etudiant en informatique",
    intro:
      "Je cree des experiences logicielles utiles, des jeux aux outils de gestion academique.",
    studyLabel: "Etudes",
    studyText: "Etudiant a TED University",
    skillsLabel: "Langages de programmation",
    projectsLabel: "Projets",
    projects: [
      {
        title: "Jeu de combat stickman en ligne",
        description:
          "Un jeu de combat multijoueur dans le navigateur, axe sur des controles rapides et un gameplay dynamique.",
      },
      {
        title: "Application web de gestion PFE",
        description:
          "Une application web pour organiser et gerer les projets de fin d'etudes (PFE), avec suivi et workflow.",
      },
    ],
    badge: "Portfolio",
    cta: "Construisons quelque chose de solide.",
    photoLabel: "Photo de profil",
  },
  ar: {
    langLabel: "اللغة",
    role: "طالب علوم الحاسوب",
    intro:
      "ابني تجارب برمجية عملية من الالعاب الى ادوات ادارة المشاريع الجامعية.",
    studyLabel: "الدراسة",
    studyText: "طالب في TED University",
    skillsLabel: "لغات البرمجة",
    projectsLabel: "المشاريع",
    projects: [
      {
        title: "لعبة قتال ستيكمان اونلاين",
        description:
          "لعبة قتال متعددة اللاعبين عبر المتصفح مع تحكم سريع واسلوب لعب ديناميكي.",
      },
      {
        title: "تطبيق ويب لادارة مشاريع PFE",
        description:
          "تطبيق ويب لتنظيم وادارة مشاريع نهاية الدراسة (PFE) مع المتابعة وسير العمل.",
      },
    ],
    badge: "معرض الاعمال",
    cta: "لنصنع شيئا قويا معا.",
    photoLabel: "الصورة الشخصية",
  },
};

const codingLanguages = ["Python", "C", "Java", "Next.js", "JavaScript", "SQL"];

export default function Home() {
  const [language, setLanguage] = useState("en");

  const isArabic = language === "ar";
  const t = useMemo(() => content[language], [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  return (
    <div className="portfolio-page">
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <main className="portfolio-shell">
        <header className="topbar">
          <span className="badge">{t.badge}</span>
          <div className="lang-switcher" role="group" aria-label={t.langLabel}>
            {[
              { key: "en", label: "EN" },
              { key: "fr", label: "FR" },
              { key: "ar", label: "AR" },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setLanguage(option.key)}
                className={language === option.key ? "lang-btn active" : "lang-btn"}
                aria-pressed={language === option.key}
              >
                {option.label}
              </button>
            ))}
          </div>
        </header>

        <section className="hero-card reveal">
          <div className="hero-inline">
            <figure className="profile-avatar" aria-label={t.photoLabel}>
              <Image
                src="/photodaddy.jpg"
                alt="Ayoub Ouenniche"
                className="profile-photo"
                width={180}
                height={120}
              />
            </figure>
            <div className="hero-copy">
              <p className="kicker">Ayoub Ouenniche</p>
              <h1>{t.role}</h1>
              <p className="intro">{t.intro}</p>
              <p className="cta">{t.cta}</p>
            </div>
          </div>
        </section>

        <section className="grid-section">
          <article className="info-card reveal delay-1">
            <h2>{t.studyLabel}</h2>
            <p>{t.studyText}</p>
            <a
              href="https://ted-university.com"
              target="_blank"
              rel="noreferrer"
            >
              ted-university.com
            </a>
          </article>

          <article className="info-card reveal delay-2">
            <h2>{t.skillsLabel}</h2>
            <ul className="chip-list">
              {codingLanguages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="projects-card reveal delay-3">
          <h2>{t.projectsLabel}</h2>
          <div className="projects-grid">
            {t.projects.map((project) => (
              <article key={project.title} className="project-item">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
