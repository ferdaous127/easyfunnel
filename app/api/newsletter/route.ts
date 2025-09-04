import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email-service';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({
        success: false,
        message: "Email invalide"
      }, { status: 400 });
    }

    // ✅ Envoyer un email de confirmation
    await sendEmail(
      email,
      "Bienvenue sur EasyFunnel 🎉",
      `<h2>Merci pour votre inscription à la newsletter EasyFunnel !</h2>
      <p>Vous recevrez nos astuces et nouveautés régulièrement.<br/>À bientôt !</p>`
    );

    return NextResponse.json({
      success: true,
      message: "Inscription validée et email de confirmation envoyé."
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Erreur lors de l’abonnement.' }, { status: 500 });
  }
}