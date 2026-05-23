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

// Performance optimization: Extracted Intl.DateTimeFormat to prevent expensive
// recreation inside the mapping loop, significantly reducing CPU overhead during render.
const dateFormatter = new Intl.DateTimeFormat(undefined);

export default function KillsPage() {
  const [kills, setKills] = useState<Kill[]>([]);

  const fetchKills = async () => {
    const res = await fetch('/api/kills');
    if (res.ok) setKills(await res.json());
  };

  useEffect(() => { fetchKills(); }, []);

  return (
    <Layout>
      <h1 className="text-2xl mb-4 text-white">Abschüsse</h1>
      <KillForm onSuccess={fetchKills} />
      <ul className="mt-6 space-y-4">
        {kills.map(k => {
          // Safeguard against unhandled RangeError if k.date is unparseable
          let formattedDate = "Invalid Date";
          try {
            const dateObj = new Date(k.date);
            if (!isNaN(dateObj.getTime())) {
              formattedDate = dateFormatter.format(dateObj);
            }
          } catch (e) {
            console.error("Invalid date encountered:", k.date);
          }

          return (
            <li key={k.id} className="p-4 bg-lightgreen rounded">
              <div>{formattedDate} &ndash; {k.count} Stück &ndash; {k.shooter} &ndash; {k.weight} kg &ndash; {k.area}</div>
              {k.photo && <img src={k.photo} alt="Foto" className="h-24 mt-2 rounded" />}
            </li>
          );
        })}
      </ul>
    </Layout>
  );
}
