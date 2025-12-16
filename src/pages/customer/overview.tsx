import Head from 'next/head';
import { useEffect, useState } from 'react';

export default function CustomerOverview() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // TODO: replace with real JWT + fetch to Nest BFF /bff/customer/overview
    const mock = {
      contracts: [{ id: 'C-001', status: 'Active' }],
      invoices: [{ id: 'INV-001', status: 'Paid' }],
      tickets: [{ id: 'INC-101', status: 'Open' }],
      health: { healthScore: 88, risk: 'LOW', suggestedUpgrades: ['premium monitoring'] },
    };
    setData(mock);
  }, []);

  return (
    <>
      <Head>
        <title>Customer Portal</title>
        <meta name="description" content="View contracts, invoices, tickets, and health score" />
      </Head>
      <main style={{ maxWidth: 960, margin: '24px auto', padding: '0 16px', fontFamily: 'Inter, sans-serif' }}>
        <h1>Customer Portal</h1>
        <section>
          <h2>Contracts</h2>
          <ul>{data?.contracts?.map((c: any) => (<li key={c.id}>{c.id} — {c.status}</li>))}</ul>
        </section>
        <section>
          <h2>Invoices</h2>
          <ul>{data?.invoices?.map((i: any) => (<li key={i.id}>{i.id} — {i.status}</li>))}</ul>
        </section>
        <section>
          <h2>Tickets</h2>
          <ul>{data?.tickets?.map((t: any) => (<li key={t.id}>{t.id} — {t.status}</li>))}</ul>
        </section>
        <section>
          <h2>Health Score</h2>
          <p>Score: {data?.health?.healthScore} | Risk: {data?.health?.risk}</p>
          <p>Upgrades: {data?.health?.suggestedUpgrades?.join(', ')}</p>
        </section>
      </main>
    </>
  );
}
