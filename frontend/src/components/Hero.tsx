"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Background geometric art */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 20% 40%, rgba(184,134,11,0.15) 0%, transparent 60%),
              radial-gradient(ellipse 60% 80% at 80% 60%, rgba(27,58,45,0.8) 0%, transparent 50%),
              radial-gradient(ellipse 50% 50% at 50% 50%, rgba(184,134,11,0.08) 0%, transparent 70%)
            `,
          }}
        />

        {/* Floating circles */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full animate-float opacity-[0.07]"
          style={{
            top: "-10%",
            right: "-5%",
            border: "1px solid var(--color-accent)",
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full animate-float-slow opacity-[0.05]"
          style={{
            bottom: "10%",
            left: "-5%",
            background: "var(--color-accent)",
          }}
        />
        <div
          className="absolute w-[200px] h-[200px] rounded-full animate-float opacity-[0.04]"
          style={{
            top: "20%",
            left: "30%",
            border: "2px solid rgba(255,255,255,0.1)",
          }}
        />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Diagonal accent line */}
        <div
          className="absolute w-[1px] h-[140%] opacity-[0.08] -rotate-[25deg]"
          style={{
            left: "65%",
            top: "-20%",
            background:
              "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
          }}
        />
        <div
          className="absolute w-[1px] h-[140%] opacity-[0.05] -rotate-[25deg]"
          style={{
            left: "68%",
            top: "-20%",
            background:
              "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Small label */}
        <p
          className="text-[0.8rem] uppercase tracking-[0.2em] mb-6 font-medium"
          style={{ color: "var(--color-accent)" }}
        >
          Coffee & Food
        </p>

        {/* Business name - massive */}
        <h1
          className="font-[family-name:var(--font-playfair)] font-bold text-white leading-[0.95] mb-8"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          Libertea
          <br />
          <span style={{ color: "var(--color-accent)" }}>Coffee & Food</span>
        </h1>

        {/* Tagline */}
        <p
          className="font-[family-name:var(--font-inter)] text-lg md:text-xl font-light max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Ankara&apos;nın kalbinde, her yudumda huzur ve lezzet.
          <br className="hidden md:block" />
          Özenle hazırlanan kahveler ve taze lezzetler.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Menüyü İncele
          </a>
          <a
            href="#iletisim"
            className="inline-block border border-white/30 text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full transition-all duration-300 hover:bg-white/10"
          >
            Bize Ulaşın
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg), transparent)",
        }}
      />
    </section>
  );
}
