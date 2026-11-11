import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { Logo } from '@/components/shared/Logo'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found: PAUSA</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-40 text-center">
        <Logo variant="full" className="w-16 text-ink" />
        <h1 className="mt-4 text-5xl">This corner is quiet.</h1>
        <p className="mt-4 text-lg text-ink-muted">
          The page you&rsquo;re looking for has moved, or never existed. Let&rsquo;s get you back to
          the table.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/">Back to the start</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/menu">See the menu</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/visit">Plan your visit</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
