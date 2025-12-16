import Head from 'next/head';

export default function Admin() {
  return (
    <>
      <Head>
        <title>Admin Panel | AI Platform</title>
        <meta name="description" content="Manage SEO content, hero copy, and feature highlights." />
      </Head>
      <main style={{ maxWidth: 900, margin: '40px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' }}>
        <h1>Admin Panel (Stub)</h1>
        <p>Plug this page into your CMS/admin API to manage content and SEO metadata.</p>
        <ul>
          <li>Update hero/title/description</li>
          <li>Manage feature cards (auth, chat, workflow, monitoring, ML/LLM)</li>
          <li>Publish blog/use-cases for SEO</li>
        </ul>
      </main>
    </>
  );
}
