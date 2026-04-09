"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Text column - 60% */}
          <div className="lg:col-span-3">
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Hakkımızda
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-primary)",
              }}
            >
              Bir Fincan Kahveden
              <br />
              Çok Daha Fazlası
            </h2>
            <div
              className="space-y-6 text-[1.125rem] leading-[1.8]"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p>
                Ankara Yenimahalle&apos;nin Emniyet Mahallesi&apos;nde, Silahtar
                Caddesi&apos;nin hareketli atmosferinde sakin bir sığınak
                olarak doğduk. Libertea, sadece bir kafe değil; sabahın ilk
                ışıklarıyla birlikte açılan kapılarıyla mahallenin buluşma
                noktası.
              </p>
              <p>
                Her kahvemiz özenle seçilmiş çekirdeklerden, her tabağımız
                günün taze malzemeleriyle hazırlanıyor. Amacımız basit:
                misafirlerimize evlerindeymiş gibi hissettirmek, ama çok daha
                lezzetli bir deneyimle.
              </p>
              <p>
                İster sabah kahvaltısı için, ister öğle molasında bir sandviç
                ve filtre kahve için, ister akşamüstü sakin bir çay saati
                için — Libertea her zaman sizi bekliyor.
              </p>
            </div>
          </div>

          {/* Decorative column - 40% */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              {/* Rating display */}
              <div
                className="relative w-64 h-64 rounded-3xl flex flex-col items-center justify-center"
                style={{ background: "var(--color-surface)" }}
              >
                <span
                  className="font-[family-name:var(--font-playfair)] font-bold leading-none"
                  style={{
                    fontSize: "5rem",
                    color: "var(--color-primary)",
                  }}
                >
                  4.0
                </span>
                <div className="flex gap-1 mt-3 mb-2">
                  {[1, 2, 3, 4].map((i) => (
                    <svg
                      key={i}
                      className="w-5 h-5"
                      fill="var(--color-accent)"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <svg
                    className="w-5 h-5"
                    fill="var(--color-text-muted)"
                    opacity={0.3}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Google Puanı
                </p>

                {/* Decorative accent shapes */}
                <div
                  className="absolute -top-4 -right-4 w-8 h-8 rounded-full"
                  style={{ background: "var(--color-accent)", opacity: 0.2 }}
                />
                <div
                  className="absolute -bottom-3 -left-3 w-12 h-12 rounded-full"
                  style={{
                    border: "2px solid var(--color-accent)",
                    opacity: 0.15,
                  }}
                />
              </div>

              {/* Background decorative shape */}
              <div
                className="absolute -z-10 top-6 left-6 w-64 h-64 rounded-3xl"
                style={{
                  background: "var(--color-primary)",
                  opacity: 0.08,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
