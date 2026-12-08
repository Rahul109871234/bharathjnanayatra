import { redirect } from 'next/navigation';

export default function SignUpLoginRedirect() {
  redirect('/login');
}
