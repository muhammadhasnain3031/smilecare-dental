import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center gradient-mesh">
      <div className="container-x text-center">
        <p className="font-serif text-7xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page Not Found</h1>
        <p className="mt-2 text-neutral-mid">The page you are looking for does not exist or has moved.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href="/appointments" variant="outline">Book Appointment</Button>
        </div>
      </div>
    </section>
  );
}
