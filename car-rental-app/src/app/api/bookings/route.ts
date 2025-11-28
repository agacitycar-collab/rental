import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Validate required fields
    const requiredFields = ['vehicleId', 'pickupDate', 'returnDate', 'pickupLocation', 'dropoffLocation', 'customerInfo'];
    for (const field of requiredFields) {
      if (!data[field]) {
        return Response.json({ error: `Missing required field: ${field}` }, { status: 400 });
      }
    }

    // Calculate rental days
    const pickupDate = new Date(data.pickupDate);
    const returnDate = new Date(data.returnDate);
    const diffTime = Math.abs(returnDate.getTime() - pickupDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calculate total based on vehicle rates and extras
    const { data: vehicle, error: vehicleError } = await supabase
      .from('vehicles')
      .select('daily_rate, weekly_rate')
      .eq('id', data.vehicleId)
      .single();

    if (vehicleError) {
      return Response.json({ error: 'Vehicle not found' }, { status: 404 });
    }

    let total = 0;
    if (diffDays >= 7) {
      const weeks = Math.floor(diffDays / 7);
      const remainingDays = diffDays % 7;
      total = (weeks * vehicle.weekly_rate) + (remainingDays * vehicle.daily_rate);
    } else {
      total = diffDays * vehicle.daily_rate;
    }

    // Add extras to total
    if (data.extras) {
      if (data.extras.gps) total += diffDays * 10;
      if (data.extras.childSeat) total += diffDays * 5;
      if (data.extras.insurance) total += diffDays * 15;
    }

    // Insert booking into database
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert([{
        vehicle_id: data.vehicleId,
        pickup_date: data.pickupDate,
        return_date: data.returnDate,
        pickup_location: data.pickupLocation,
        dropoff_location: data.dropoffLocation,
        customer_info: data.customerInfo,
        extras: data.extras || {},
        total_amount: total,
        status: 'pending'
      }])
      .select()
      .single();

    if (bookingError) {
      console.error('Error creating booking:', bookingError);
      return Response.json({ error: 'Failed to create booking' }, { status: 500 });
    }

    // Return booking details
    return Response.json({ 
      success: true, 
      bookingId: booking.id,
      total: total,
      message: 'Booking created successfully' 
    });
  } catch (error) {
    console.error('Error processing booking:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    // Fetch all bookings
    const { data: bookings, error } = await supabase
      .from('bookings')
      .select(`
        *,
        vehicles (make, model)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bookings:', error);
      return Response.json({ error: 'Failed to fetch bookings' }, { status: 500 });
    }

    return Response.json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}