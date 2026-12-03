import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Blog — HOMEpreneurs™",
  description: "Insights on home-based business ownership, franchise alternatives, and building income without the overhead.",
};

export default function BlogPage() {
  return (
    <>
      <section style={{ background: "#0D0D0D", padding: "10rem 1.5rem 5rem" }}>
        <div className="container-xl" style={{ textAlign: "center" }}>
          <div className="tag reveal reveal-up" style={{ marginBottom: "1.5rem" }}>Blog</div>
          <h1 className="display-heading reveal reveal-up delay-100" style={{ color: "#F9F7F2", marginBottom: "1.25rem" }}>
            Ideas for the <span style={{ color: "#F5C518" }}>New Class of Entrepreneur</span>
          </h1>
          <p className="reveal reveal-fade delay-200" style={{ color: "#9E9E9E", maxWidth: "560px", margin: "0 auto", lineHeight: 1.8 }}>
            Ownership, freedom, and smarter ways to build a business without the overhead.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ background: "#F9F7F2", minHeight: "50vh" }}>
        <div className="container-xl">
          <div id="soro-blog"></div>
        </div>
      </section>
      <Script src="https://app.trysoro.com/api/embed/4b02d347-b72c-4a5e-b3fc-51f42ad25584" strategy="afterInteractive" />
    </>
  );
}
