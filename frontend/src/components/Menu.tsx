"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const menuCategories = [
  {
    title: "Kahve Çeşitleri",
    description:
      "Özenle kavrulmuş çekirdeklerden hazırlanan espresso bazlı içecekler, filtre kahveler ve soğuk demleme seçenekleri. Her fincan, ustalıkla hazırlanır.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
        />
      </svg>
    ),
    items: [
      { name: "Espresso", price: "₺45" },
      { name: "Cappuccino", price: "₺65" },
      { name: "Latte", price: "₺70" },
      { name: "Filtre Kahve", price: "₺55" },
      { name: "Soğuk Demleme", price: "₺75" },
      { name: "Türk Kahvesi", price: "₺50" },
    ],
  },
  {
    title: "Kahvaltı & Yiyecekler",
    description:
      "Güne enerjik başlamak için serpme kahvaltı, tost çeşitleri ve taze pişmiş börekler. Her sabah taze hazırlanan özel menü.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.126-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265z"
        />
      </svg>
    ),
    items: [
      { name: "Serpme Kahvaltı", price: "₺220" },
      { name: "Tost Çeşitleri", price: "₺85" },
      { name: "Sandviç", price: "₺95" },
      { name: "Börek Tabağı", price: "₺75" },
      { name: "Salata", price: "₺90" },
      { name: "Waffle", price: "₺110" },
    ],
  },
  {
    title: "Tatlılar & İçecekler",
    description:
      "Günlük taze hazırlanan pastalar, cheesecake ve mevsim meyveleriyle hazırlanan smoothie ve limonatalar. Tatlı bir mola için ideal.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
        />
      </svg>
    ),
    items: [
      { name: "San Sebastian", price: "₺95" },
      { name: "Cheesecake", price: "₺90" },
      { name: "Brownie", price: "₺85" },
      { name: "Smoothie", price: "₺80" },
      { name: "Taze Limonata", price: "₺60" },
      { name: "Çay", price: "₺30" },
    ],
  },
];

export default function Menu() {
  const ref = useScrollReveal();

  return (
    <section id="menu" className="py-28 lg:py-36" style={{ background: "var(--color-surface)" }}>
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Menümüz
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold leading-tight"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
              color: "var(--color-primary)",
            }}
          >
            Özenle Hazırlanan Lezzetler
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((cat, i) => (
            <div
              key={cat.title}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl p-8 lg:p-10 border border-neutral-200/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/30`}
            >
              <div className="mb-6">{cat.icon}</div>
              <h3
                className="font-[family-name:var(--font-playfair)] font-semibold text-lg mb-3"
                style={{ color: "var(--color-primary)" }}
              >
                {cat.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "var(--color-text-muted)" }}
              >
                {cat.description}
              </p>

              {/* Menu items */}
              <div className="space-y-3">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-center"
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--color-text)" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-accent)" }}
                    >
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp order CTA */}
        <div className="text-center mt-16">
          <p
            className="text-sm mb-6"
            style={{ color: "var(--color-text-muted)" }}
          >
            Sipariş vermek veya rezervasyon yapmak mı istiyorsunuz?
          </p>
          <a
            href="https://wa.me/905324796625?text=Merhaba%2C%20Libertea%20Coffee%20%26%20Food%27dan%20sipari%C5%9F%20vermek%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white text-sm uppercase tracking-[0.1em] font-medium px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp ile Sipariş Ver
          </a>
        </div>
      </div>
    </section>
  );
}
