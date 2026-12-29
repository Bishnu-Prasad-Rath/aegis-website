import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TECHNICAL_FAQ_ITEMS } from '@/data/faq';
import { cn } from '@/lib/utils';

export function TechnicalFAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border/65 bg-base"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 xl:border-x xl:border-border/55">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
            >
              Technical FAQ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Direct answers on architecture, runtime overhead, language
              servers, load testing, and privacy.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-t border-b border-border">
              {TECHNICAL_FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const answerId = `faq-answer-${idx}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-primary transition-colors hover:text-secondary outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-muted transition-transform duration-150',
                            isOpen && 'rotate-180 text-primary'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      className={cn(
                        'pb-5 pr-8 text-sm leading-relaxed text-secondary',
                        !isOpen && 'hidden'
                      )}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
