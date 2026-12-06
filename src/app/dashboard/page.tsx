import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/auth';
import BionisDashboardDemo from '@/components/watermelon/bionis-dashboard/demo';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;
  const user = verifySessionToken(token);

  if (!user) {
    redirect('/login');
  }

  return <BionisDashboardDemo />;
}
