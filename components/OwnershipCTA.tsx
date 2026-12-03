import Link from "next/link";

export default function OwnershipCTA() {
  return (
    <section style={{ background: "#0D0D0D", padding: "5rem 1.5rem", textAlign: "center", borderTop: "1px solid rgba(245,197,24,0.25)" }}>
      <div className="container-xl" style={{ maxWidth: "760px" }}>
        <div className="section-label reveal reveal-up" style={{ marginBottom: "1rem" }}>Invest in a Business. Not a Building.™</div>
        <h2 className="reveal reveal-up" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: "#F9F7F2", lineHeight: 1.1, marginBottom: "1rem", letterSpacing: "-0.03em" }}>
          Ready to Own <span style={{ color: "#F5C518" }}>Something Real?</span>
        </h2>
        <p className="reveal reveal-fade" style={{ color: "#9E9E9E", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2rem" }}>
          Build income-producing businesses without the overhead, restrictions, and massive startup costs of traditional franchises.
        </p>
        <div className="reveal reveal-up" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/contact" className="btn-yellow">Book a Discovery Call →</Link>
          <Link href="/manifesto" className="btn-outline">Read the Manifesto</Link>
        </div>
      </div>
    </section>
  );
}
