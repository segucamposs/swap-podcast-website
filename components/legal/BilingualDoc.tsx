import Link from "next/link";

export type DocSection = { id: string; title: string; body: React.ReactNode };

type Lang = {
  code: "es" | "en";
  label: string;
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: DocSection[];
};

/**
 * One page, two languages: Spanish first, English below, with a jump link
 * between them. Used by the SWAP Studio pages (/studio, /studio/privacy,
 * /studio/terms). Styling matches app/(public)/privacidad.
 */
export default function BilingualDoc({ es, en }: { es: Lang; en: Lang }) {
  return (
    <div className="bg-black min-h-screen">
      {[es, en].map((l, i) => (
        <div key={l.code} id={l.code} lang={l.code}>
          <section className="bg-zinc-950 border-b border-white/5 py-16 px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="text-brand-orange text-sm font-medium uppercase tracking-widest font-mono">
                  {l.eyebrow}
                </p>
                <Link
                  href={i === 0 ? "#en" : "#es"}
                  className="text-xs font-mono text-white/40 hover:text-white/70 transition-colors"
                >
                  {i === 0 ? en.label : es.label} ↓
                </Link>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {l.title}
              </h1>
              <p className="text-white/40 text-lg max-w-xl">{l.intro}</p>
            </div>
          </section>

          <div className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-12">
            {l.sections.map((s) => (
              <section
                key={s.id}
                aria-labelledby={`${l.code}-${s.id}-heading`}
              >
                <h2
                  id={`${l.code}-${s.id}-heading`}
                  className="text-2xl font-bold text-white mb-4"
                >
                  {s.title}
                </h2>
                <div className="flex flex-col gap-4 text-white/55 text-base leading-relaxed max-w-2xl [&_a]:text-brand-orange [&_a:hover]:text-brand-orange/70 [&_strong]:text-white/80 [&_strong]:font-semibold [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-3 [&_ul]:list-disc [&_ul]:pl-5">
                  {s.body}
                </div>
              </section>
            ))}

            <p className="text-xs text-white/25 font-mono">{l.updated}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
