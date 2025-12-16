import Head from 'next/head';
import { useRouter } from 'next/router';

export default function TicketPage() {
  const router = useRouter();
  const { id } = router.query;
  return (
    <>
      <Head>
        <title>Ticket {id} | Self-Service</title>
        <meta name="description" content="View ticket status and summary." />
      </Head>
      <main style={{ maxWidth: 800, margin: '24px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' }}>
        <h1>Ticket {id}</h1>
        <p>Status and details coming from backend (connect to gateway for real data).</p>
      </main>
    </>
  );
}
