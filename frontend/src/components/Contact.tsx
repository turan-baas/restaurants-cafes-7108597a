"use client";

import { useState, FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      if (!res.ok) throw new Error("Gönderim başarısız");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="iletisim" className="py-28 lg:py-36" style={{ background: "var(--color-surface)" }}>
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact info + form */}
          <div>
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              İletişim
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-primary)",
              }}
            >
              Bize Ulaşın
            </h2>

            {/* Contact details */}
            <div className="space-y-4 mb-10">
              <a
                href="tel:+905324796625"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                  style={{ background: "var(--color-primary)" }}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <span
                  className="text-[1.05rem] font-medium group-hover:underline"
                  style={{ color: "var(--color-text)" }}
                >
                  0532 479 66 25
                </span>
              </a>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "var(--color-primary)" }}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <span
                  className="text-[1.05rem]"
                  style={{ color: "var(--color-text)" }}
                >
                  Emniyet Mah. Silahtar Cd. No:10, 06100 Yenimahalle/Ankara
                </span>
              </div>

              <a
                href="https://wa.me/905324796625"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#25D366]">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span
                  className="text-[1.05rem] font-medium group-hover:underline"
                  style={{ color: "var(--color-text)" }}
                >
                  WhatsApp ile Yazın
                </span>
              </a>
            </div>

            {/* Contact Form */}
            {status === "success" ? (
              <div
                className="bg-white rounded-2xl p-10 text-center"
                style={{ border: "2px solid var(--color-accent)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "var(--color-accent)", color: "white" }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3
                  className="font-[family-name:var(--font-playfair)] text-xl font-semibold mb-2"
                  style={{ color: "var(--color-primary)" }}
                >
                  Mesajınız Alındı!
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  En kısa sürede size geri dönüş yapacağız.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 transition-all duration-200"
                  />
                  <input
                    type="email"
                    placeholder="E-posta"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 transition-all duration-200"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Telefon"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 transition-all duration-200"
                />
                <textarea
                  placeholder="Mesajınız"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 transition-all duration-200 resize-none"
                />
                {status === "error" && (
                  <p className="text-red-600 text-sm">
                    Bir hata oluştu. Lütfen tekrar deneyin.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Gönderiliyor..." : "Mesaj Gönder"}
                </button>
              </form>
            )}
          </div>

          {/* Right - Map placeholder */}
          <div className="flex items-center">
            <div
              className="w-full rounded-2xl overflow-hidden relative"
              style={{
                background: "var(--color-primary)",
                minHeight: "500px",
                border: "2px solid var(--color-accent)",
              }}
            >
              {/* Map-style background */}
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Roads */}
                <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/10" />
                <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white/10" />
                <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-white/5" />
                <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-white/5" />
              </div>

              {/* Center pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: "var(--color-accent)" }}
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  {/* Pulse */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full animate-ping opacity-20"
                    style={{ background: "var(--color-accent)" }}
                  />
                </div>
              </div>

              {/* Bottom info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[var(--color-primary)] to-transparent pt-16">
                <h3 className="text-white font-[family-name:var(--font-playfair)] font-semibold text-lg mb-1">
                  Libertea Coffee & Food
                </h3>
                <p className="text-white/60 text-sm mb-4">
                  Emniyet Mah. Silahtar Cd. No:10, Yenimahalle
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Emniyet+Silahtar+Cd+No+10+06100+Yenimahalle+Ankara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 hover:bg-white/20"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                  Google Maps&apos;te Aç
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
