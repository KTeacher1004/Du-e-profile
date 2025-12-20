import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Get recipient email from environment variable or use default
    const recipientEmail = process.env.CONTACT_EMAIL || 'khiematwork@gmail.com';

    // Debug: Check environment variables
    console.log('🔍 Debug - Environment check:');
    console.log('RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY);
    console.log('RESEND_API_KEY length:', process.env.RESEND_API_KEY?.length || 0);
    console.log('RESEND_FROM_EMAIL:', process.env.RESEND_FROM_EMAIL || 'not set');
    console.log('CONTACT_EMAIL:', recipientEmail);

    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.log('⚠️ Resend API key not found!');
      console.log('Contact Form Submission (Resend not configured):');
      console.log('Name:', name);
      console.log('Email:', email);
      console.log('Message:', message);
      console.log('Would send to:', recipientEmail);
      console.log('\nTo enable email sending:');
      console.log('1. Get API key from https://resend.com');
      console.log('2. Set RESEND_API_KEY in .env.local');
      console.log('3. Restart the server (npm run dev)');
      console.log('\n⚠️ IMPORTANT: Make sure you RESTARTED the server after creating/editing .env.local!');
      
      return NextResponse.json(
        { 
          success: false,
          error: 'Email service not configured. Please check server logs.',
          message: 'Form submitted but email not sent. Please contact directly at phamnkdu@gmail.com'
        },
        { status: 200 }
      );
    }

    // Try to send email using Resend
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
      
      console.log('📧 Attempting to send email via Resend...');
      console.log('From:', fromEmail);
      console.log('To:', recipientEmail);
      
      const { data, error } = await resend.emails.send({
        from: `Portfolio Contact <${fromEmail}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `New Contact Form Message from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0891b2;">New Contact Form Submission</h2>
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; background-color: white; padding: 15px; border-radius: 4px; margin-top: 10px;">${message}</p>
            </div>
            <p style="color: #6b7280; font-size: 12px;">This message was sent from your portfolio contact form.</p>
          </div>
        `,
      });
      
      if (error) {
        console.error('❌ Resend API error:', JSON.stringify(error, null, 2));
        return NextResponse.json(
          { 
            success: false,
            error: 'Failed to send email. Please try again later or contact directly.',
            details: error.message || 'Unknown error'
          },
          { status: 500 }
        );
      }

      console.log('✅ Email sent successfully!');
      console.log('Resend response:', JSON.stringify(data, null, 2));

      return NextResponse.json(
        { 
          success: true, 
          message: 'Thank you for your message! I will get back to you soon.' 
        },
        { status: 200 }
      );
    } catch (resendError) {
      console.error('❌ Resend email error:', resendError);
      console.error('Error details:', JSON.stringify(resendError, null, 2));
      
      return NextResponse.json(
        { 
          success: false,
          error: 'Failed to send email. Please try again later.',
          details: resendError.message || 'Unknown error'
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Failed to process your request' },
      { status: 500 }
    );
  }
}

