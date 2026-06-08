import { NewsletterForm } from '@/components/forms/NewsletterForm';

export function Newsletter() {
  return (
    <section className="bg-gradient-to-r from-accent to-primary py-16">
      <div className="container-x text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Join Our Newsletter</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">
          Get dental tips, exclusive offers, and 10% off your first treatment when you subscribe.
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
