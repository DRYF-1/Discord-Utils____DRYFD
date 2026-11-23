import type { Metadata } from 'next';
import { DiscordLoginWorkbench } from '@/components/login/discord-login-workbench';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Sign in with Discord',
  description: 'Sign in to Discord-Utils with your Discord account.',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#16171d] text-white">
      <SiteHeader showSignIn={false} showNavLinks={false} />
      <main className="flex flex-1 flex-col">
        <DiscordLoginWorkbench />
      </main>
    </div>
  );
}
