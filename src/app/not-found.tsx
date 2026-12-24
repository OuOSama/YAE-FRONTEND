import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Page Not Found | YAE',
  description: 'The page you’re looking for doesn’t exist.',
}

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 text-foreground">
      <Card className="w-full max-w-sm text-center">
        <CardContent className="flex flex-col items-center gap-4 py-8">
          <p className="text-5xl font-medium">404</p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Page not found
          </h1>
          <p className="text-sm text-muted-foreground">
            The page you’re looking for doesn’t exist.
          </p>
          <Link href="/" className={cn(buttonVariants(), 'mt-2')}>
            Back to home
          </Link>
        </CardContent>
      </Card>
    </main>
  )
}
