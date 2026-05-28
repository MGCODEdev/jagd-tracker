import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import KillForm from '../components/KillForm';

interface Kill {
  id: number;
  date: string;
  count: number;
  shooter: string;
  weight: number;
  area: string;
  photo?: string;
}

export default function KillsPage() {
  const [kills, setKills] = useState<Kill[]>([]);

  const fetchKills = async () => {
    const res = await fetch('/api/kills');
    if (res.ok) setKills(await res.json());
  };

  useEffect(() => { fetchKills(); }, []);

  // Instantiate formatter once to avoid CPU overhead inside the render loop.
  // Using undefined for locale falls back to the system default safely.
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });

  return (
    <Layout>
      <h1 className="text-2xl mb-4 text-white">Abschüsse</h1>
      <KillForm onSuccess={fetchKills} />
      <ul className="mt-6 space-y-4">
        {kills.map(k => (
          <li key={k.id} className="p-4 bg-lightgreen rounded">
            <div>{dateFormatter.format(new Date(k.date))} &ndash; {k.count} Stück &ndash; {k.shooter} &ndash; {k.weight} kg &ndash; {k.area}</div>
            {k.photo && <img src={k.photo} alt="Foto" className="h-24 mt-2 rounded" />}
          </li>
        ))}
      </ul>
    </Layout>
  );
}
