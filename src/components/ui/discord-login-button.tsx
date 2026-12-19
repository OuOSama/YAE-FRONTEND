'use client'

import { buttonVariants } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { cn } from '@/lib/utils'
import { Button } from './button'

export default function DiscordLoginButton() {
  const handleLogin = async () => {
    await authClient.signIn.social({
      provider: 'discord',
      callbackURL: `${window.location.origin}/`,
    })
  }

  return (
    <Button
      type="button"
      onClick={handleLogin}
      className={cn(buttonVariants(), 'h-10 px-5 sm:h-9')}
    >
      Discord
    </Button>
  )
}
