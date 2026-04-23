import { useEffect, useState, useMemo } from 'react';
import { Chart } from 'react-chartjs-2';
import 'chart.js/auto';

interface Kill {
  date: string;
  count: number;
  shooter: string;
  weight: number;
  area: string;
}

// ⚡ Bolt: Extract formatter to avoid recreating it on every render or in the loop.
// Using undefined instead of 'default' to prevent invalid BCP 47 language tag crashes.
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

export default function Dashboard() {
  const [kills, setKills] = useState<Kill[]>([]);

  useEffect(() => {
    fetch('/api/kills')
      .then(res => res.json())
      .then(data => setKills(data));
  }, []);

  // ⚡ Bolt: Optimize aggregations
  // 1. Merge multiple iterations over `kills` into a single pass (O(2N) -> O(N))
  // 2. Wrap in useMemo to prevent recalculation on every render
  // 3. Use extracted dateFormatter for efficient date parsing
  const { areaLabels, areaData, monthLabels, monthData } = useMemo(() => {
    const areaMap: Record<string, number> = {};
    const monthMap: Record<string, number> = {};

    for (let i = 0; i < kills.length; i++) {
      const k = kills[i];
      // Aggregate by area
      areaMap[k.area] = (areaMap[k.area] || 0) + k.count;

      // Aggregate by month
      const month = dateFormatter.format(new Date(k.date));
      monthMap[month] = (monthMap[month] || 0) + k.count;
    }

    return {
      areaLabels: Object.keys(areaMap),
      areaData: Object.values(areaMap),
      monthLabels: Object.keys(monthMap),
      monthData: Object.values(monthMap),
    };
  }, [kills]);

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl mb-4">Berichte</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-darkgreen p-4 rounded">
          <h3 className="mb-2">Abschüsse nach Gebiet</h3>
          <Chart type="pie" data={{ labels: areaLabels, datasets: [{ data: areaData }] }} />
        </div>
        <div className="bg-darkgreen p-4 rounded">
          <h3 className="mb-2">Monatliche Abschüsse</h3>
          <Chart type="bar" data={{ labels: monthLabels, datasets: [{ data: monthData }] }} />
        </div>
      </div>
      <a
        href="/api/export"
        className="inline-block mt-6 px-4 py-2 bg-lightgreen rounded hover:bg-green-600"
      >Daten als Excel exportieren</a>
    </div>
	  );
}
