import { motion, useReducedMotion } from "framer-motion";
import type { LegalPageData } from "../content/legal";

/** One legal / info page, drawn from the data in src/content/legal.ts */
export default function LegalPage({ page }: { page: LegalPageData }) {
  const reduce = useReducedMotion();
  return (
    <main className="bg-white pt-[68px]">
      <motion.article
        key={page.id}
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl px-6 py-16 sm:py-24"
      >
        <a href="#top" className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-body transition-colors hover:text-zion">
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">←</span> Back to home
        </a>

        <h1 className="display d-xl mt-8">{page.title}</h1>
        {page.updated && <p className="mt-4 text-sm text-body">{page.updated}</p>}

        <div className="mt-12 space-y-12">
          {page.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">{s.heading}</h2>}
              {s.paragraphs?.map((p, j) => (
                <p key={j} className={`whitespace-pre-line text-lg leading-relaxed text-body ${s.heading || j > 0 ? "mt-4" : ""}`}>{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-5 space-y-3">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex gap-4 text-lg leading-relaxed text-body">
                      <span aria-hidden="true" className="mt-[0.7em] h-2 w-2 shrink-0 bg-zion" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {page.closing && <p className="mt-14 border-t-2 border-ink pt-6 font-heading text-2xl font-semibold tracking-tight">{page.closing}</p>}
      </motion.article>
    </main>
  );
}