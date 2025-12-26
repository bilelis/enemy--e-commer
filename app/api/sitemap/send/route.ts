import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, city, address, total } = body;

    // Validate environment variables
    const resendApiKey = process.env.RESEND_API_KEY;
    const enemyEmail = process.env.ENEMY_EMAIL;

    if (!resendApiKey) {
      console.error('Missing RESEND_API_KEY environment variable');
      return NextResponse.json({ 
        error: 'Server configuration error: Missing API key' 
      }, { status: 500 });
    }

    if (!enemyEmail) {
      console.error('Missing ENEMY_EMAIL environment variable');
      return NextResponse.json({ 
        error: 'Server configuration error: Missing email address' 
      }, { status: 500 });
    }

    const resend = new Resend(resendApiKey);

    const { data, error } = await resend.emails.send({
      from: 'ENEMY Store <onboarding@resend.dev>',
      to: [enemyEmail],
      subject: `New Order: ${name}`,
      html: `
        <h1>Nouvelle Commande - ENEMY</h1>
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Téléphone:</strong> ${phone}</p>
        <p><strong>Ville:</strong> ${city}</p>
        <p><strong>Adresse:</strong> ${address}</p>
        <p><strong>Total:</strong> ${total} DT</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    console.error('API error:', error);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}