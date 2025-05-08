import { getCsrfToken, signIn } from 'next-auth/react';
import { useState } from 'react';

export default function Login({ csrfToken }: { csrfToken: string }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <div className="min-h-screen flex items-center justify-center bg-darkgreen text-white">
      <form
        method="post"
        action="/api/auth/callback/credentials"
        className="p-6 bg-lightgreen rounded-lg w-full max-w-sm"
      >
        <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
        <h1 className="text-2xl mb-4">Login</h1>
        <label className="block mb-2">Email</label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-4 p-2 rounded"
        />
        <label className="block mb-2">Passwort</label>
        <input
          name="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 p-2 rounded"
        />
        <button
          type="submit"
          onClick={() => signIn('credentials', { email, password })}
          className="w-full py-2 rounded bg-gray-800 hover:bg-gray-700"
        >Anmelden</button>
      </form>
    </div>
  );
}

export async function getServerSideProps(context: any) {
  return {
    props: { csrfToken: await getCsrfToken(context) }
  };
}
