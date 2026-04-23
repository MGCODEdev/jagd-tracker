import { useState } from 'react';

interface KillFormProps {
  onSuccess: () => void;
}

export default function KillForm({ onSuccess }: KillFormProps) {
  const [date, setDate] = useState('');
  const [count, setCount] = useState(1);
  const [shooter, setShooter] = useState('');
  const [weight, setWeight] = useState('');
  const [area, setArea] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('date', date);
    formData.append('count', String(count));
    formData.append('shooter', shooter);
    formData.append('weight', weight);
    formData.append('area', area);
    if (photo) formData.append('photo', photo);

    await fetch('/api/kills', { method: 'POST', body: formData });
    onSuccess();
    setDate(''); setCount(1); setShooter(''); setWeight(''); setArea(''); setPhoto(null);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-darkgreen text-white rounded">
      <div className="grid gap-4 md:grid-cols-2">
        <label>
          Datum
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 rounded text-black" />
        </label>
        <label>
          Stück
          <input type="number" min="1" value={count} onChange={e => setCount(+e.target.value)} className="w-full p-2 rounded text-black" />
        </label>
        <label>
          Erleger
          <input type="text" value={shooter} onChange={e => setShooter(e.target.value)} className="w-full p-2 rounded text-black" />
        </label>
        <label>
          Gewicht
          <input type="text" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-2 rounded text-black" />
        </label>
        <label className="md:col-span-2">
          Jagdgebiet
          <input type="text" value={area} onChange={e => setArea(e.target.value)} className="w-full p-2 rounded text-black" />
        </label>
        <label className="md:col-span-2">
          Foto
          <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files?.[0] ?? null)} className="w-full" />
        </label>
      </div>
      <button type="submit" className="mt-4 px-4 py-2 rounded bg-lightgreen hover:bg-green-600">Speichern</button>
    </form>
	  );
}
