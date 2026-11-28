import Link from "next/link";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { RightNav } from "@/components/RightNav";
import { SectionReveal } from "@/components/SectionReveal";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

function ProjectAbstractPreview({
  type,
}: {
  type: "network" | "wireframe" | "terminal";
}) {
  if (type === "network") {
    return (
      <div className="proj-preview flex h-36 items-center justify-center border border-stone bg-[#EAE4D3]/70 p-4">
        <svg viewBox="0 0 210 90" className="h-full w-full">
          <line x1="35" y1="26" x2="105" y2="26" stroke="#64705A" strokeWidth="1.5" />
          <line x1="105" y1="26" x2="175" y2="26" stroke="#64705A" strokeWidth="1.5" />
          <line x1="105" y1="26" x2="105" y2="66" stroke="#64705A" strokeWidth="1.5" />
          <line x1="105" y1="66" x2="165" y2="66" stroke="#A84B3C" strokeWidth="1.5" />
          <circle cx="35" cy="26" r="4.5" fill="#20231F" />
          <circle cx="105" cy="26" r="5" fill="#A84B3C" />
          <circle cx="175" cy="26" r="4.5" fill="#20231F" />
          <circle cx="105" cy="66" r="4.5" fill="#64705A" />
          <circle cx="165" cy="66" r="4.5" fill="#20231F" />
        </svg>
      </div>
    );
  }

  if (type === "wireframe") {
    return (
      <div className="proj-preview hidden w-28 border border-stone bg-[#EAE4D3] p-2 font-mono text-[8px] text-ink/60 sm:block">
        <p className="text-ink">DAFFA</p>
        <div className="my-1 h-px w-full bg-vermilion" />
        <p>PORTFOLIO</p>
      </div>
    );
  }

  return (
    <div className="proj-preview hidden w-28 border border-ink/20 bg-darkSurface p-2 font-mono text-[8px] text-softMatcha sm:block">
      <p className="text-paper">&gt; boot_os</p>
      <p>&gt; kernel</p>
      <p className="text-vermilion">&gt; planned_</p>
    </div>
  );
}

export default function Home() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <main className="overflow-x-hidden">
      <RightNav />

      {/* 1 · OPENING (EDITORIAL POSTER + SOFT TOP GRADIENT) */}
      <div className="bg-gradient-to-b from-[#E2DAC4] via-[#EBE5D4] to-paper">
        <section className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-between px-6 py-10 sm:px-12 lg:pr-44">
          <header className="o-1 flex items-center justify-between border-b border-stone pb-4 font-mono text-[11px] tracking-[0.18em] text-matcha">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span className="font-medium text-ink">
                {profile.name.toUpperCase()}
              </span>
            </div>
            <span>PORTFOLIO · {profile.year}</span>
          </header>

          <div className="my-auto grid items-center gap-12 py-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="o-2 font-mono text-xs uppercase tracking-[0.24em] text-matcha">
                Information Systems
                <br />
                Student
              </p>

              <h1 className="o-3 mt-6 text-5xl font-semibold leading-[1.03] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[72px]">
                {profile.name}
              </h1>

              <p className="o-3 mt-4 font-serif text-3xl italic text-matcha sm:text-4xl">
                {profile.tagline}
              </p>

              <div className="o-line mt-10 h-px w-full bg-stone" />

              <div className="o-4 mt-6 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#profile"
                  className="inline-flex items-center gap-3 border border-ink/20 bg-paper/80 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition hover:border-matcha hover:bg-matcha hover:text-paper"
                >
                  <span>Scroll to explore</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink/55">
                  {profile.location.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="o-4 hidden justify-end lg:flex">
              <div className="relative w-52 border border-ink/15 bg-[#EAE4D3] p-6 font-mono">
                <div className="mb-6 h-12 w-full bg-matcha p-3 text-[10px] tracking-[0.16em] text-paper">
                  CURRENTLY
                  <br />
                  UNDERGRADUATE
                </div>
                <p className="text-[11px] leading-5 tracking-[0.14em] text-ink">
                  INFORMATION
                  <br />
                  SYSTEMS
                  <br />
                  UNMUL
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-stone pt-3 text-[10px] text-matcha">
                  <span>{profile.year}</span>
                  <span className="h-2 w-2 rounded-full bg-vermilion" />
                </div>
              </div>
            </div>
          </div>

          <div className="o-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink/50">
            <span>IT SUPPORT · NETWORKING · WEB DEV</span>
            <span>01 — INTRO</span>
          </div>
        </section>
      </div>

      {/* 2 · PROFILE */}
      <SectionReveal
        id="profile"
        dataSec="profile"
        className="mx-auto max-w-6xl border-t border-stone px-6 py-24 sm:px-12 sm:py-32 lg:pr-44"
      >
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="reveal d1 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span>Profile</span>
            </div>

            <h2 className="reveal d1 mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl">
              A LITTLE
              <br />
              <span className="italic text-matcha">ABOUT ME.</span>
            </h2>

            <div className="reveal d2 mt-8 space-y-1 text-sm">
              <p className="font-semibold text-ink">{profile.name}</p>
              <p className="text-ink/70">
                {profile.role} · {profile.university}
              </p>
            </div>

            <div className="reveal d2 my-6 h-px w-16 bg-vermilion" />

            <div className="reveal d3 max-w-lg space-y-4 text-sm leading-7 text-ink/75">
              {profile.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="reveal d3 mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] text-matcha">
              {profile.interests.map((interest, idx) => (
                <span key={interest} className="flex items-center gap-6">
                  <span>{interest}</span>
                  {idx < profile.interests.length - 1 && (
                    <span className="text-vermilion">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <ProfilePhoto
            src={profile.photo}
            alt={`${profile.name} — Profile`}
            initials={profile.initials}
          />
        </div>
      </SectionReveal>

      {/* 3 · EXPERIENCE */}
      <SectionReveal
        id="experience"
        dataSec="experience"
        className="mx-auto max-w-6xl border-t border-stone px-6 py-24 sm:px-12 sm:py-32 lg:pr-44"
      >
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="reveal d1">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span>Experience</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl text-ink sm:text-5xl">
              Practical <span className="italic text-matcha">journey.</span>
            </h2>
            <p className="mt-4 max-w-xs text-xs leading-6 text-ink/65">
              Hands-on roles across IT support, hardware maintenance, and campus
              organization.
            </p>
          </div>

          <ExperienceTimeline items={experiences} />
        </div>
      </SectionReveal>

      {/* 4 · EDUCATION (ACADEMIC RECORD) */}
      <SectionReveal className="mx-auto max-w-6xl px-6 pb-20 sm:px-12 lg:pr-44">
        <div className="reveal d1 border border-ink/20 bg-[#EAE4D3]/60 p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span>Academic Record · Education</span>
            </div>
            <span className="border border-matcha px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] text-matcha">
              VERIFIED
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <span className="bg-softMatcha/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                Undergraduate · Current
              </span>
              <h3 className="mt-3 text-xl font-semibold text-ink">
                {profile.university}
              </h3>
              <p className="mt-1 text-sm text-ink/75">
                {profile.major} · {profile.faculty}
              </p>
              <div className="mt-4 h-[2px] w-12 bg-vermilion" />
            </div>

            <div className="border-t border-stone pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <span className="bg-softMatcha/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                Vocational Education
              </span>
              <h3 className="mt-3 text-xl font-semibold text-ink">
                {profile.vocationalSchool}
              </h3>
              <p className="mt-1 text-sm text-ink/75">
                {profile.vocationalMajor}
              </p>
              <div className="mt-4 h-[2px] w-12 bg-matcha" />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* 5 · CURRENTLY EXPLORING */}
      <SectionReveal className="border-y border-stone bg-[#E6E0CF] px-6 py-16 sm:px-12 lg:pr-44">
        <div className="reveal d1 mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
            <span className="h-2 w-2 rounded-full bg-vermilion" />
            <span>Currently Exploring</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-serif text-2xl italic text-ink sm:text-3xl">
            {profile.exploring.map((topic, idx) => (
              <span key={topic} className="flex items-center gap-8">
                <span>{topic}</span>
                {idx < profile.exploring.length - 1 && (
                  <span className="text-matcha">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* 6 · PROJECTS (INTERACTIVE ARCHIVE) */}
      <SectionReveal
        id="projects"
        dataSec="projects"
        className="mx-auto max-w-6xl px-6 py-24 sm:px-12 sm:py-32 lg:pr-44"
      >
        <div className="reveal d1 flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
            <span className="h-2 w-2 rounded-full bg-vermilion" />
            <span>Selected Work · Projects</span>
          </div>
          <span className="font-mono text-[11px] text-ink/50">
            ARCHIVE / {profile.year}
          </span>
        </div>

        {/* Featured Project 01 */}
        {featuredProject && (
          <Link
            href={`/projects/${featuredProject.slug}`}
            className="proj-card reveal d2 mt-10 block border border-ink/15 p-7 sm:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="proj-shift">
                <div className="flex items-center gap-3 font-mono text-[11px] text-matcha">
                  <span>{featuredProject.number}</span>
                  <span>·</span>
                  <span>{featuredProject.status.toUpperCase()}</span>
                </div>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 text-sm text-ink/70">
                  {featuredProject.shortMeta}
                </p>
                <div className="mt-7 inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-ink">
                  <span>VIEW PROJECT</span>
                  <span className="proj-arrow transition-transform">↗</span>
                </div>
              </div>

              <ProjectAbstractPreview type={featuredProject.previewType} />
            </div>
          </Link>
        )}

        {/* Other Projects */}
        <div className="mt-6 border-t border-stone">
          {otherProjects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`proj-card reveal ${
                idx === 0 ? "d2" : "d3"
              } block border-b border-stone py-7 sm:px-4`}
            >
              <div className="grid items-center gap-6 sm:grid-cols-[1.35fr_0.65fr]">
                <div className="proj-shift">
                  <span className="font-mono text-[11px] text-matcha">
                    {project.number} · {project.status.toUpperCase()}
                  </span>
                  <h3 className="mt-1.5 text-xl font-semibold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink/65">
                    {project.shortMeta}
                  </p>
                </div>
                <div className="flex items-center justify-between sm:justify-end sm:gap-6">
                  <ProjectAbstractPreview type={project.previewType} />
                  <span className="proj-arrow text-lg text-ink/50 transition-transform">
                    ↗
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </SectionReveal>

      {/* 7 · SKILLS (TYPOGRAPHIC POSTER) */}
      <SectionReveal
        id="skills"
        dataSec="skills"
        className="mx-auto max-w-6xl border-t border-stone px-6 py-24 sm:px-12 sm:py-32 lg:pr-44"
      >
        <div className="reveal d1 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-matcha">
          <span className="h-2 w-2 rounded-full bg-vermilion" />
          <span>Skills</span>
        </div>

        <div className="mt-12 space-y-14">
          <div className="reveal d1 border-b border-stone pb-10">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              <span>{skillsData.networking.highlights[0]}</span>
              <span className="text-matcha">
                {skillsData.networking.highlights[1]}
              </span>
              <span>{skillsData.networking.highlights[2]}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink/70">
              {skillsData.networking.items.map((skill, idx) => (
                <span key={skill} className="flex items-center gap-4">
                  <span>{skill}</span>
                  {idx < skillsData.networking.items.length - 1 && (
                    <span className="text-vermilion">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal d2 border-b border-stone pb-10">
            <p className="font-mono text-xs tracking-[0.18em] text-matcha">
              {skillsData.development.label}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-2xl font-semibold text-ink sm:text-4xl">
              {skillsData.development.items.map((item, idx) => (
                <span
                  key={item}
                  className={
                    idx === 1
                      ? "font-serif font-normal italic text-ink/70"
                      : idx === 4
                        ? "text-ink/70"
                        : ""
                  }
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal d3">
            <p className="font-mono text-xs tracking-[0.18em] text-matcha">
              {skillsData.working.label}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-xl font-medium text-ink sm:text-2xl">
              {skillsData.working.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* SOFT GRADIENT TRANSITION TO DARK SURFACE */}
      <div
        aria-hidden="true"
        className="h-28 w-full bg-gradient-to-b from-paper via-[#989A89] to-darkSurface sm:h-36"
      />

      {/* 8 · CONTACT & CLOSING (DARK SURFACE) */}
      <SectionReveal
        id="contact"
        dataSec="contact"
        className="bg-darkSurface px-6 py-24 text-paper sm:px-12 sm:py-32 lg:pr-44"
      >
        <div className="mx-auto max-w-6xl">
          <div className="reveal d1">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-softMatcha">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span>Contact</span>
            </div>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-paper sm:text-6xl">
              LET&apos;S CONNECT.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-paper/75">
              If you&apos;d like to talk about a project, technology, or just say
              hello.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 font-mono text-xs tracking-[0.18em] text-paper">
              <a
                href={`mailto:${profile.contact.email}`}
                className="border-b border-softMatcha/40 pb-1 transition hover:border-vermilion hover:text-softMatcha"
              >
                EMAIL ↗
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="border-b border-softMatcha/40 pb-1 transition hover:border-vermilion hover:text-softMatcha"
              >
                LINKEDIN ↗
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="border-b border-softMatcha/40 pb-1 transition hover:border-vermilion hover:text-softMatcha"
              >
                GITHUB ↗
              </a>
            </div>
          </div>

          <div className="reveal d2 my-20 border-y border-paper/15 py-14">
            <p className="font-serif text-4xl leading-[1.12] text-paper sm:text-6xl lg:text-[68px]">
              KEEP LEARNING.
              <br />
              <span className="italic text-softMatcha">KEEP BUILDING.</span>
            </p>
            <div className="mt-8 h-[2px] w-20 bg-vermilion" />
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-paper/60">
            <span>
              © {profile.year} {profile.name.toUpperCase()}
            </span>
            <a href="#" className="text-softMatcha transition hover:text-paper">
              BACK TO TOP ↑
            </a>
          </footer>
        </div>
      </SectionReveal>
    </main>
  );
}