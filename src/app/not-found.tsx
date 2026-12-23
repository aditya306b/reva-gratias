import { Container, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-display text-8xl text-brass">404</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">This page has moved, or never existed.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">Let&apos;s get you back to something useful.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" arrow>Back to home</Button>
        <Button href="/insights" variant="secondary">Read our insights</Button>
      </div>
    </Container>
  );
}
