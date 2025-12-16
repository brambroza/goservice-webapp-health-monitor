import Head from 'next/head';
import Link from 'next/link';

const faqs = [
  { slug: 'reset-password', question: 'How to reset password?', answer: 'Use the reset link in your email or contact support.' },
  { slug: 'billing-101', question: 'Where to view invoices?', answer: 'Invoices are available under Billing in your account.' },
];

export default function Faqs() {
  return (
    <>
      <Head>
        <title>FAQs | Self-Service</title>
        <meta name="description" content="Frequently asked questions for customers and end-users." />
      </Head>
      <main style={{ maxWidth: 860, margin: '24px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' }}>
        <h1>FAQs</h1>
        <ul>
          {faqs.map((f) => (
            <li key={f.slug} style={{ marginBottom: 12 }}>
              <Link href={`/faqs/${f.slug}`} style={{ color: '#2563eb', fontWeight: 600 }}>
                {f.question}
              </Link>
              <p>{f.answer}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
