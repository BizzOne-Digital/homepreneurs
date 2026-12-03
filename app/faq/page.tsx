import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "FAQ — HOMEpreneurs™",
  description: "Answers to the most common questions about owning a HOMEpreneurs™ home-based business: experience, training, territories, financing, and getting started.",
};

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section style={{ background: "#0D0D0D", padding: "10rem 1.5rem 5rem" }}>
        <div className="container-xl" style={{ textAlign: "center" }}>
          <div className="tag reveal reveal-up" style={{ marginBottom: "1.5rem" }}>FAQ</div>
          <h1 className="display-heading reveal reveal-up delay-100" style={{ color: "#F9F7F2", marginBottom: "1.25rem" }}>
            Frequently Asked <span style={{ color: "#F5C518" }}>Questions</span>
          </h1>
          <p className="reveal reveal-fade delay-200" style={{ color: "#9E9E9E", maxWidth: "560px", margin: "0 auto", lineHeight: 1.8 }}>
            Everything you need to know about owning a business, not a building.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ background: "#F9F7F2" }}>
        <div className="container-xl" style={{ maxWidth: "860px" }}>
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" style={{ borderBottom: "1px solid #E8E4DA", padding: "1.25rem 0" }}>
              <summary style={{ cursor: "pointer", fontWeight: 800, fontSize: "1.05rem", color: "#0D0D0D", listStyle: "none", display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <span><span style={{ color: "#6AAB00", marginRight: "0.6rem" }}>{String(i + 1).padStart(2, "0")}</span>{f.q}</span>
                <span className="faq-icon" style={{ color: "#F5C518", fontSize: "1.4rem", lineHeight: 1 }}>+</span>
              </summary>
              <p style={{ color: "#555", lineHeight: 1.85, marginTop: "0.85rem", paddingLeft: "2.1rem" }}>{f.a}</p>
            </details>
          ))}
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <p style={{ color: "#555", marginBottom: "1.25rem" }}>Still have questions? Let&apos;s talk.</p>
            <Link href="/contact" className="btn-yellow">Book a Discovery Call →</Link>
          </div>
        </div>
        <style>{`.faq-item summary::-webkit-details-marker{display:none}.faq-item[open] .faq-icon{transform:rotate(45deg)}.faq-icon{transition:transform .2s}`}</style>
      </section>
    </>
  );
}
