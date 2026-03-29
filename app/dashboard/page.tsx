import { getSession } from '@/lib/session';

export default async function DashboardPage({ req }: { req: Request }) {
  const session = getSession(req);

  if (!session) {
    return <p>Redirecting to login...</p>;
  }

  return (
    <div>
      <h1>Welcome to the Dashboard</h1>
      <p>You are logged in as {session.userId}</p>
    </div>
  );
}