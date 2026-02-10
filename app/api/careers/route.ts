import { NextRequest, NextResponse } from 'next/server';

// This will be set by the user - placeholder for now
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'jobTitle', 'experience', 'country', 'hearAboutUs', 'resumeLink', 'coverLetter'];
    const missingFields = requiredFields.filter(field => !body[field] || (typeof body[field] === 'string' && body[field].trim() === ''));
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Please fill in all required fields.',
          errors: missingFields.reduce((acc, field) => {
            acc[field] = `${field} is required`;
            return acc;
          }, {} as Record<string, string>)
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.', errors: { email: 'Invalid email format' } },
        { status: 400 }
      );
    }

    // Validate phone
    const phoneDigits = body.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid phone number.', errors: { phone: 'Phone number must be at least 10 digits' } },
        { status: 400 }
      );
    }

    // Validate resume link URL
    try {
      new URL(body.resumeLink);
    } catch {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid resume link URL.', errors: { resumeLink: 'Invalid URL format' } },
        { status: 400 }
      );
    }

    if (!GOOGLE_SCRIPT_URL) {
      console.error('GOOGLE_SCRIPT_URL is not set');
      return NextResponse.json(
        { success: false, message: 'Server configuration error. Please contact support.' },
        { status: 500 }
      );
    }

    // Send to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'career',
        data: {
          name: body.name,
          email: body.email,
          phone: body.phone,
          jobTitle: body.jobTitle,
          experience: body.experience,
          country: body.country,
          hearAboutUs: body.hearAboutUs,
          resumeLink: body.resumeLink,
          coverLetter: body.coverLetter,
        },
      }),
    });

    const result = await response.json();

    if (result.success) {
      return NextResponse.json({ success: true, message: 'Application submitted successfully!' });
    } else {
      return NextResponse.json(
        { success: false, message: result.error || 'Failed to submit application. Please try again.' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error submitting career form:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
