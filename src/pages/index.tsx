import Head from 'next/head';
import Link from 'next/link';

const features = [
  { title: 'AI Chat & Support', desc: 'Serve customers via embedded webview or LINE LIFF with instant answers.' },
  { title: 'Self-Service', desc: 'Check ticket status, FAQs, KB recommendations, and submit requests.' },
  { title: 'Omnichannel Ready', desc: 'Works inside LINE, in-app browsers, or mobile web with responsive layout.' },
  { title: 'SEO Friendly', desc: 'SSR-ready landing with shareable previews and structured content.' },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>AI Mini Portal | Chat & Self-Service</title>
        <meta
          name="description"
          content="Embedded portal for chat, ticket status, and AI support. Optimized for LINE LIFF, in-app browsers, and SEO."
        />
        <meta name="keywords" content="LINE LIFF, AI chat, self-service, ticket status, customer portal" />
        <meta property="og:title" content="AI Mini Portal" />
        <meta property="og:description" content="Chat, ticket tracking, and AI support in one lightweight portal." />
      </Head>
      <main style={mainStyle}>
        <header style={{ marginBottom: 28 }}>
          <p style={badgeStyle}>MINI APP</p>
          <h1 style={h1Style}>Chat, Track, and Resolve — Anywhere</h1>
          <p style={subStyle}>
            Drop this webview into LINE or your mobile app. Customers can chat, view ticket status, and get AI-driven
            recommendations with fast load and SEO-ready content.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
            <Link href="/self-service" style={ctaStyle}>
              Go to Self-Service
            </Link>
            <Link href="/admin" style={secondaryStyle}>
              Admin / CMS
            </Link>
          </div>
        </header>

        <section id="features" style={gridStyle}>
          {features.map((f) => (
            <article key={f.title} style={cardStyle}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </section>

        <section style={{ marginTop: 32 }}>
          <h2>What customers can do</h2>
          <ul>
            <li>Chat with AI or agents (via chat-api / ML API)</li>
            <li>Check ticket/workflow status (via gateway to ERP/Workflow)</li>
            <li>View alerts/maintenance notices</li>
            <li>Read FAQs/KB articles with shareable SEO links</li>
          </ul>
        </section>
      </main>
    </>
  );
}

const mainStyle: React.CSSProperties = { maxWidth: 960, margin: '32px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' };
const badgeStyle: React.CSSProperties = { fontWeight: 700, color: '#2563eb', letterSpacing: '0.03em' };
const h1Style: React.CSSProperties = { fontSize: '2.2rem', margin: '8px 0' };
const subStyle: React.CSSProperties = { color: '#475569', maxWidth: 760 };
const cardStyle: React.CSSProperties = {
  padding: 14,
  borderRadius: 12,
  border: '1px solid #e2e8f0',
  background: '#fff',
  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
};
const gridStyle: React.CSSProperties = { display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' };
const ctaStyle: React.CSSProperties = {
  padding: '10px 14px',
  background: '#2563eb',
  color: '#fff',
  borderRadius: 10,
  textDecoration: 'none',
  fontWeight: 600,
};
const secondaryStyle: React.CSSProperties = {
  padding: '10px 14px',
  background: '#e2e8f0',
  color: '#0f172a',
  borderRadius: 10,
  textDecoration: 'none',
  fontWeight: 600,
};

const cardStyle: React.CSSProperties = {
  padding: 16,
  borderRadius: 12,
  border: '1px solid #e2e8f0',
  background: '#fff',
  boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)',
};

const ctaStyle: React.CSSProperties = {
  padding: '10px 14px',
  background: '#2563eb',
  color: '#fff',
  borderRadius: 10,
  textDecoration: 'none',
  fontWeight: 600,
};

const secondaryStyle: React.CSSProperties = {
  padding: '10px 14px',
  background: '#e2e8f0',
  color: '#0f172a',
  borderRadius: 10,
  textDecoration: 'none',
  fontWeight: 600,
};
