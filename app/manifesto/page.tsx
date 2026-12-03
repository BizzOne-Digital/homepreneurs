import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The HOMEpreneurs™ Manifesto — Invest In A Business. Not A Building.",
  description: "The anti-franchise movement. Why we believe success starts with customers, systems, and execution — not square footage.",
};

type Block = { heading: string; body: (string | string[])[] };

const blocks: Block[] = [
  {
    heading: "We Believe Business Ownership Should Be Accessible",
    body: [
      "Too many people are locked out of entrepreneurship because they believe they need hundreds of thousands of dollars to get started.",
      "They've been told they need:",
      ["A retail location", "Commercial rent", "Equipment loans", "Corporate approvals", "Franchise fees", "Years of debt"],
      "We reject that thinking.",
      "We believe ordinary people should have access to real business ownership without risking their future on unnecessary overhead.",
    ],
  },
  {
    heading: "We Believe Ownership Matters",
    body: [
      "Most people spend their lives building someone else's dream.",
      ["Someone else's company.", "Someone else's brand.", "Someone else's retirement.", "Someone else's wealth."],
      "We believe entrepreneurs deserve the opportunity to build something they can truly call their own.",
      ["Something that reflects their effort.", "Something that grows with them.", "Something that creates freedom and long-term value."],
    ],
  },
  {
    heading: "We Believe Freedom Is a Competitive Advantage",
    body: [
      ["Freedom creates innovation.", "Freedom creates opportunity.", "Freedom creates ownership."],
      ["The freedom to work from home.", "The freedom to serve your community.", "The freedom to choose your path.", "The freedom to build a business around your life instead of building your life around a business."],
      "We believe entrepreneurs perform best when they have room to grow without unnecessary restrictions.",
    ],
  },
  {
    heading: "We Believe Overhead Is the Enemy",
    body: [
      "Too many businesses fail before they ever have the opportunity to succeed.",
      ["Not because of competition.", "Not because of poor ideas.", "Not because people don't work hard."],
      "They fail because overhead becomes the business.",
      ["The rent.", "The utilities.", "The payroll.", "The equipment payments.", "The obligations."],
      "We believe entrepreneurs should focus first on acquiring customers and generating revenue, not maintaining expensive infrastructure.",
    ],
  },
  {
    heading: "We Believe Customers Are the Asset",
    body: [
      ["A building is not an asset if it sits empty.", "An office is not an asset if it produces no revenue.", "A storefront is not an asset if nobody walks through the door."],
      ["Customers are assets.", "Relationships are assets.", "Recurring revenue is an asset.", "Reputation is an asset.", "Systems are assets."],
      "These are the things we help entrepreneurs build.",
    ],
  },
  {
    heading: "We Believe One Income Stream Is Too Risky",
    body: [
      "The world has changed.",
      ["Job security is no longer guaranteed.", "Pensions are disappearing.", "Corporate loyalty rarely goes both ways."],
      "We believe individuals and families deserve multiple paths to income, growth, and financial independence.",
      ["Not dependence.", "Not uncertainty.", "Opportunity."],
    ],
  },
  {
    heading: "We Believe Home-Based Businesses Are the Future",
    body: [
      "Technology has changed the rules.",
      "Business can be launched, managed, marketed, and scaled from almost anywhere.",
      "The next generation of entrepreneurs does not need massive infrastructure to build something meaningful.",
      ["They need customers.", "They need systems.", "They need determination.", "They need a path forward."],
      "That's what HOMEpreneurs™ was built to provide.",
    ],
  },
  {
    heading: "We Believe Entrepreneurs Deserve Better",
    body: [
      ["Better than overwhelming startup costs.", "Better than restrictive franchise agreements.", "Better than endless royalty payments.", "Better than sacrificing flexibility for ownership.", "Better than waiting for permission.", "Better than settling."],
      "We believe there is a smarter path.",
      ["A leaner path.", "A more practical path.", "A path built for real people."],
    ],
  },
  {
    heading: "We Are Not a Franchise",
    body: [
      ["We are not a storefront.", "We are not a corporate system designed to control entrepreneurs.", "We are not a one-size-fits-all model."],
      "We are something different.",
      ["A community of builders.", "Problem-solvers.", "Risk-takers.", "Owners."],
      "People who believe there is a better way to build a future.",
      "People who understand that true entrepreneurship isn't about owning a building.",
      ["It's about owning your opportunity.", "Owning your effort.", "Owning your future."],
    ],
  },
];

const p: React.CSSProperties = { color: "#C9C5BB", fontSize: "1.1rem", lineHeight: 1.85, marginBottom: "1.25rem" };

export default function ManifestoPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ background: "#0D0D0D", padding: "10rem 1.5rem 6rem" }}>
        <div className="container-xl" style={{ maxWidth: "820px", textAlign: "center" }}>
          <div className="tag reveal reveal-up" style={{ marginBottom: "1.5rem" }}>The HOMEpreneurs™ Manifesto</div>
          <h1 className="display-heading reveal reveal-up delay-100" style={{ color: "#F9F7F2", marginBottom: "1.5rem" }}>
            Invest In A Business.<br /><span style={{ color: "#F5C518" }}>Not A Building.</span>
          </h1>
          <p className="reveal reveal-fade delay-200" style={{ ...p, color: "#9E9E9E" }}>The Anti-Franchise Movement.</p>
        </div>
      </section>

      {/* OPENING */}
      <section className="section-pad" style={{ background: "#1A1A1A" }}>
        <div className="container-xl" style={{ maxWidth: "760px" }}>
          <p className="reveal reveal-fade" style={p}>For decades, entrepreneurs have been told that success starts with a location.</p>
          <p className="reveal reveal-fade" style={{ ...p, color: "#F9F7F2", fontWeight: 700 }}>A storefront. An office. A warehouse. A franchise location. A commercial lease.</p>
          <p className="reveal reveal-fade" style={{ ...p, fontSize: "1.8rem", fontWeight: 900, color: "#F5C518" }}>We disagree.</p>
          <p className="reveal reveal-fade" style={p}>We believe success starts with customers, systems, and execution.</p>
          <p className="reveal reveal-fade" style={{ ...p, color: "#F9F7F2", fontWeight: 700 }}>Not square footage. Not expensive build-outs. Not long-term leases. Not overhead.</p>
          <p className="reveal reveal-fade" style={p}>HOMEpreneurs™ was built on a simple idea:</p>
          <p className="reveal reveal-up" style={{ ...p, fontSize: "1.6rem", fontWeight: 900, color: "#6AAB00", marginBottom: 0 }}>Invest in a business. Not a building.</p>
        </div>
      </section>

      {/* BELIEFS */}
      {blocks.map((b, i) => (
        <section key={b.heading} style={{ background: i % 2 === 0 ? "#0D0D0D" : "#1A1A1A", padding: "4.5rem 1.5rem" }}>
          <div className="container-xl" style={{ maxWidth: "760px" }}>
            <div className="section-label reveal reveal-up" style={{ marginBottom: "0.75rem" }}>{String(i + 1).padStart(2, "0")}</div>
            <h2 className="reveal reveal-up" style={{ fontSize: "clamp(1.6rem,3vw,2.3rem)", fontWeight: 900, color: "#F9F7F2", lineHeight: 1.15, marginBottom: "1.75rem", letterSpacing: "-0.02em" }}>{b.heading}</h2>
            {b.body.map((item, j) =>
              Array.isArray(item) ? (
                <ul key={j} className="reveal reveal-fade" style={{ listStyle: "none", padding: 0, margin: "0 0 1.25rem", borderLeft: "3px solid #F5C518", paddingLeft: "1.25rem" }}>
                  {item.map(li => <li key={li} style={{ color: "#F9F7F2", fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.9 }}>{li}</li>)}
                </ul>
              ) : (
                <p key={j} className="reveal reveal-fade" style={p}>{item}</p>
              )
            )}
          </div>
        </section>
      ))}

      {/* WELCOME */}
      <section style={{ background: "#F5C518", padding: "6rem 1.5rem", textAlign: "center" }}>
        <div className="container-xl" style={{ maxWidth: "820px" }}>
          <h2 className="reveal reveal-up" style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 900, color: "#0D0D0D", lineHeight: 1.1, marginBottom: "1rem", letterSpacing: "-0.03em" }}>Welcome to HOMEpreneurs™</h2>
          <p className="reveal reveal-up" style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0D0D0D", marginBottom: "2rem" }}>A New Class of Entrepreneur.</p>
          <div className="reveal reveal-fade" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginBottom: "2rem" }}>
            {["Real Businesses.", "Proven Systems.", "Multiple Opportunities.", "Home-Based Freedom.", "North American Growth."].map(t => (
              <span key={t} style={{ background: "#0D0D0D", color: "#F5C518", fontWeight: 800, padding: "0.5rem 1rem", fontSize: "0.9rem" }}>{t}</span>
            ))}
          </div>
          <p className="reveal reveal-up" style={{ fontSize: "1.5rem", fontWeight: 900, color: "#0D0D0D", marginBottom: "1.5rem" }}>Invest In A Business. Not A Building.™</p>
          <p className="reveal reveal-fade" style={{ color: "#333", maxWidth: "580px", margin: "0 auto 2rem", lineHeight: 1.8 }}>
            Ready to explore ownership? Book a discovery call and discover which HOMEpreneurs™ opportunity fits your goals, lifestyle, and vision for the future.
          </p>
          <Link href="/contact" className="reveal reveal-up" style={{ background: "#0D0D0D", color: "#F5C518", fontWeight: 700, padding: "1rem 2.5rem", textDecoration: "none", fontSize: "1rem", display: "inline-block" }}>Book a Discovery Call →</Link>
        </div>
      </section>
    </>
  );
}
