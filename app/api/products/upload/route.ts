import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    console.log('📤 API Upload - Début de l\'upload');

    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({
        success: false,
        message: 'Aucun fichier fourni'
      }, { status: 400 });
    }

    // Vérifications
    if (file.type !== 'application/pdf') {
      return NextResponse.json({
        success: false,
        message: 'Seuls les fichiers PDF sont acceptés'
      }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB
      return NextResponse.json({
        success: false,
        message: 'Le fichier ne peut pas dépasser 10MB'
      }, { status: 400 });
    }

    // Créer le dossier uploads s'il n'existe pas
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'products');
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }

    // Générer un nom de fichier unique
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileName = `${timestamp}_${originalName}`;
    const filePath = path.join(uploadsDir, fileName);

    // Écrire le fichier
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // URL publique du fichier
    const fileUrl = `/uploads/products/${fileName}`;

    console.log('✅ Fichier uploadé:', fileUrl);

    return NextResponse.json({
      success: true,
      fileUrl,
      fileName,
      fileSize: file.size,
      message: 'Fichier uploadé avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur upload:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de l\'upload du fichier'
    }, { status: 500 });
  }
}