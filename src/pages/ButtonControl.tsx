import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, Building2 } from 'lucide-react';
import { Seo } from '@/components/Seo';

export type ProjectVisibility = 'anugrah' | 'skyline' | 'both' | 'none';

export const HERO_VISIBILITY_KEY = 'hero_project_visibility';

export function getHeroProjectVisibility(): ProjectVisibility {
  if (typeof window === 'undefined') return 'both';
  const saved = window.localStorage.getItem(HERO_VISIBILITY_KEY);
  if (saved === 'anugrah' || saved === 'skyline' || saved === 'both' || saved === 'none') {
    return saved;
  }
  return 'both';
}

const options: { value: ProjectVisibility; label: string; description: string }[] = [
  {
    value: 'anugrah',
    label: 'Anugrah',
    description: 'Show only Anugrah Homes card on the Home hero section.',
  },
  {
    value: 'skyline',
    label: 'Skyline',
    description: 'Show only Skyline Aero Homes card on the Home hero section.',
  },
  {
    value: 'both',
    label: 'Both',
    description: 'Alternate between Anugrah Homes and Skyline Aero Homes every 5 seconds.',
  },
  {
    value: 'none',
    label: 'None',
    description: 'Hide both project cards from the Home hero section.',
  },
];

export default function ButtonControl() {
  const [selected, setSelected] = useState<ProjectVisibility>(() => getHeroProjectVisibility());

  const handleSelect = (value: ProjectVisibility) => {
    setSelected(value);
    window.localStorage.setItem(HERO_VISIBILITY_KEY, value);
  };

  return (
    <>
      <Seo title="Hero Card Control — Jattari" path="/button" />
      <section className="min-h-screen bg-royal-deep px-4 pb-20 pt-32 text-cream">
        <div className="mx-auto max-w-xl rounded-2xl border border-gold/40 bg-[#0d213f]/90 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-gold">
                Hero Project Card Control
              </h1>
              <p className="text-xs text-cream/70">
                Choose which project card is visible on the Home page.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {options.map((opt) => {
              const isChecked = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition ${
                    isChecked
                      ? 'border-gold bg-gold/15 shadow-[0_0_20px_rgba(245,197,66,0.2)]'
                      : 'border-gold/20 bg-royal-deep/60 hover:border-gold/50'
                  }`}
                >
                  <div>
                    <p className="font-display text-base font-bold text-cream">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-cream/70">{opt.description}</p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                      isChecked
                        ? 'border-gold bg-gold text-royal-deep'
                        : 'border-cream/30 bg-transparent text-transparent'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-gold/15 pt-5">
            <span className="text-xs text-cream/65">
              Active: <strong className="uppercase text-gold">{selected}</strong>
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-gradient px-4 py-2 text-xs font-bold uppercase tracking-wider text-royal-deep shadow-gold-glow transition hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
