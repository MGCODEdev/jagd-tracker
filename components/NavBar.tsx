import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

export default function NavBar() {
  const { data: session } = useSession();
  return (
    <nav className="bg-lightgreen text-white p-4 flex justify-between">
      <div className="space-x-4">
        <Link href="/">
          <a className="font-bold">Dashboard</a>
        </Link>
        <Link href="/kills">
          <a>Abschüsse</a>
        </Link>
      </div>
      {session && (
        <button onClick={() => signOut()} className="hover:underline">
          Abmelden
        </button>
      )}
    </nav>
  );
}
