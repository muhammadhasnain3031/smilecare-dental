import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateBookingId } from '@/lib/utils';

const schema = z.object({
  serviceSlug: z.string().min(1),
  doctorSlug: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  age: z.coerce.number().min(1).max(120),
  gender: z.enum(['male', 'female', 'other']),
  diabetes: z.boolean().optional(),
  hypertension: z.boolean().optional(),
  allergies: z.boolean().optional(),
  complaint: z.string().min(5),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid appointment data.' },
        { status: 400 }
      );
    }

    // In production: persist to DB, send confirmation email/SMS, sync calendar.
    const bookingId = generateBookingId();

    return NextResponse.json({ success: true, bookingId }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
}
