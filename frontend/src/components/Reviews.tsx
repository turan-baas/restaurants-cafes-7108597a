"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Her sabah işe gitmeden önce uğruyorum. Filtre kahveleri ve taze sıkılmış portakal suyu müthiş. Personel her zaman güler yüzlü, kendimi evimde gibi hissediyorum.",
    name: "Elif Yılmaz",
    label: "Google Yorumu",
  },
  {
    text: "Kahvaltı tabağı çok zengin ve lezzetli. Fiyat-performans olarak Yenimahalle'nin en iyi kafelerinden biri. Arkadaşlarıma da tavsiye ettim, hepsi bayıldı.",
    name: "Mehmet Kaya",
    label: "Google Yorumu",
  },
  {
    text: "Sakin atmosferi ve kaliteli kahvesiyle favorim oldu. Özellikle soğuk demleme kahvelerini mutlaka deneyin. Hafta sonları brunch için ideal bir mekan.",
    name: "Ayşe Demir",
    label: "Google Yorumu",
  },
];

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="yorumlar" className="py-28 lg:py-36">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating Header */}
        <div className="text-center mb-16">
          <p
            className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Müşteri Yorumları
          </p>
          <div
            className="font-[family-name:var(--font-playfair)] font-bold leading-none mb-4"
            style={{
              fontSize: "6rem",
              color: "var(--color-primary)",
            }}
          >
            4
          </div>
          <div className="flex gap-1 justify-center mb-3">
            {[1, 2, 3, 4].map((i) => (
              <svg
                key={i}
                className="w-6 h-6"
                fill="var(--color-accent)"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <svg
              className="w-6 h-6"
              fill="var(--color-text-muted)"
              opacity={0.3}
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Google üzerinden değerlendirildi
          </p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 opacity-[0.08]"
                fill="var(--color-accent)"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
              </svg>

              <p
                className="text-[0.95rem] italic leading-relaxed mb-6"
                style={{ color: "var(--color-text)" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                  style={{ background: "var(--color-primary)" }}
                >
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {review.label}
                  </p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg
                      key={s}
                      className="w-3.5 h-3.5"
                      fill="var(--color-accent)"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
