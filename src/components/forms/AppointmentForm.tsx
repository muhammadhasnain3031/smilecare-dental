'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Calendar, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ServiceIcon } from '@/components/ui/DentalIcons';
import { cn } from '@/lib/utils';

const schema = z.object({
  serviceSlug: z.string().min(1, 'Please select a service'),
  doctorSlug: z.string().min(1, 'Please select a doctor'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number required'),
  email: z.string().email('Valid email required'),
  age: z.coerce.number().min(1, 'Age required').max(120),
  gender: z.enum(['male', 'female', 'other']),
  diabetes: z.boolean().optional(),
  hypertension: z.boolean().optional(),
  allergies: z.boolean().optional(),
  complaint: z.string().min(5, 'Please describe your concern'),
});

type FormValues = z.infer<typeof schema>;

const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '18:00', '18:30'];

const steps = ['Service & Doctor', 'Date & Time', 'Your Details'];

export function AppointmentForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { gender: 'male' },
  });

  const selectedService = watch('serviceSlug');
  const selectedDoctor = watch('doctorSlug');
  const selectedTime = watch('time');

  const next = async () => {
    const fields: Record<number, (keyof FormValues)[]> = {
      0: ['serviceSlug', 'doctorSlug'],
      1: ['date', 'time'],
    };
    const valid = await trigger(fields[step]);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setBookingId(json.bookingId);
        toast.success('Appointment booked successfully!');
      } else {
        toast.error(json.error || 'Something went wrong.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (bookingId) {
    return (
      <div className="rounded-3xl border border-success/30 bg-success/5 p-8 text-center sm:p-12">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success text-white">
          <Check size={32} />
        </div>
        <h3 className="text-2xl font-bold">Appointment Confirmed!</h3>
        <p className="mt-2 text-neutral-mid">Your booking reference number is:</p>
        <p className="mt-3 font-mono text-2xl font-bold text-primary">{bookingId}</p>
        <p className="mt-4 text-sm text-neutral-mid">
          A confirmation has been sent via SMS and email. We look forward to seeing you!
        </p>
        <Button href="/" className="mt-6">Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-neutral-light bg-white p-6 shadow-lg sm:p-8">
      {/* Progress */}
      <div className="mb-8 flex items-center justify-between">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors',
                  i < step ? 'bg-success text-white' : i === step ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-mid'
                )}
              >
                {i < step ? <Check size={16} /> : i + 1}
              </div>
              <span className="mt-1 hidden text-xs font-semibold text-neutral-mid sm:block">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn('mx-2 h-0.5 flex-1', i < step ? 'bg-success' : 'bg-neutral-light')} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <label className="mb-2 block text-sm font-semibold text-neutral-dark">Select a Service</label>
              <select {...register('serviceSlug')} className="mb-1 w-full rounded-xl border border-neutral-light px-4 py-3 focus-ring">
                <option value="">Choose a specialty…</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
              {errors.serviceSlug && <p className="mb-3 text-xs text-danger">{errors.serviceSlug.message}</p>}

              <label className="mb-2 mt-5 block text-sm font-semibold text-neutral-dark">Select a Doctor</label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {doctors.map((d) => (
                  <button
                    type="button"
                    key={d.slug}
                    onClick={() => setValue('doctorSlug', d.slug, { shouldValidate: true })}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-3 text-left transition-all',
                      selectedDoctor === d.slug ? 'border-primary bg-accent-light' : 'border-neutral-light hover:border-accent'
                    )}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ServiceIcon name="tooth" width={20} height={20} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-neutral-dark">{d.name}</span>
                      <span className="block text-xs text-neutral-mid">{d.specialty}</span>
                    </span>
                  </button>
                ))}
              </div>
              {errors.doctorSlug && <p className="mt-2 text-xs text-danger">{errors.doctorSlug.message}</p>}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-neutral-dark">
                <Calendar size={16} /> Select a Date
              </label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                {...register('date')}
                className="mb-1 w-full rounded-xl border border-neutral-light px-4 py-3 focus-ring"
              />
              {errors.date && <p className="mb-3 text-xs text-danger">{errors.date.message}</p>}

              <label className="mb-3 mt-5 flex items-center gap-2 text-sm font-semibold text-neutral-dark">
                <Clock size={16} /> Available Time Slots
              </label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {timeSlots.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setValue('time', t, { shouldValidate: true })}
                    className={cn(
                      'rounded-lg border py-2 text-sm font-medium transition-all',
                      selectedTime === t ? 'border-primary bg-primary text-white' : 'border-neutral-light hover:border-accent'
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.time && <p className="mt-2 text-xs text-danger">{errors.time.message}</p>}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full Name" error={errors.name?.message}>
                  <input {...register('name')} className="input-base" placeholder="Your name" />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <input {...register('phone')} className="input-base" placeholder="+92 300 0000000" />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input {...register('email')} className="input-base" placeholder="you@email.com" />
                </Field>
                <Field label="Age" error={errors.age?.message}>
                  <input type="number" {...register('age')} className="input-base" placeholder="30" />
                </Field>
              </div>

              <Field label="Gender">
                <select {...register('gender')} className="input-base">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </Field>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-neutral-dark">Medical History (if any)</legend>
                <div className="flex flex-wrap gap-4">
                  {(['diabetes', 'hypertension', 'allergies'] as const).map((c) => (
                    <label key={c} className="flex items-center gap-2 text-sm capitalize text-neutral-mid">
                      <input type="checkbox" {...register(c)} className="h-4 w-4 rounded accent-primary" />
                      {c}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="Chief Complaint" error={errors.complaint?.message}>
                <textarea {...register('complaint')} rows={3} className="input-base" placeholder="Briefly describe your dental concern…" />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
          {step > 0 ? (
            <Button type="button" variant="outline" size="md" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft size={16} /> Back
            </Button>
          ) : (
            <span />
          )}
          {step < 2 ? (
            <Button type="button" onClick={next}>
              Continue <ArrowRight size={16} />
            </Button>
          ) : (
            <Button type="submit" disabled={submitting}>
              {submitting ? <><LoadingSpinner /> Booking…</> : 'Confirm Booking'}
            </Button>
          )}
        </div>
      </form>

      <style jsx global>{`
        .input-base {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #f7fafc;
          background: #f7fafc;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
        }
        .input-base:focus {
          outline: 2px solid #00c6ae;
          outline-offset: 2px;
          background: #fff;
        }
      `}</style>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-neutral-dark">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
