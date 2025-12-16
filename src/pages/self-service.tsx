import Head from 'next/head';
import Link from 'next/link';

export default function SelfService() {
  return (
    <>
      <Head>
        <title>Self-Service Portal</title>
        <meta name="description" content="Check ticket status, chat with AI, and browse FAQs." />
      </Head>
      <main style={{ maxWidth: 900, margin: '24px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' }}>
        <h1>Self-Service</h1>
        <p>Lightweight experience suitable for LINE webview or in-app browser.</p>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <article style={card}>
            <h3>Check Ticket</h3>
            <p>Lookup your ticket ID and get status instantly.</p>
            <Link href="/ticket/lookup" style={link}>Open</Link>
          </article>
          <article style={card}>
            <h3>Chat with AI</h3>
            <p>Ask questions, get KB recommendations, or route to support.</p>
            <Link href="/chat" style={link}>Chat</Link>
          </article>
          <article style={card}>
            <h3>FAQs</h3>
            <p>Browse most common questions with SEO-friendly links.</p>
            <Link href="/faqs" style={link}>Browse</Link>
          </article>
        </div>
      </main>
    </>
  );
}

const card: React.CSSProperties = {
  padding: 16,
  border: '1px solid #e2e8f0',
  borderRadius: 12,
  background: '#fff',
};

const link: React.CSSProperties = {
  color: '#2563eb',
  fontWeight: 600,
  textDecoration: 'none',
};
