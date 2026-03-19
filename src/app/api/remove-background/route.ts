import { NextRequest, NextResponse } from 'next/server';
import { removeBackgroundFromRemoveBg } from '@/lib/api/removebg';
import { removeBackgroundFromClipdrop } from '@/lib/api/clipdrop';
import { validateFile } from '@/lib/validation/fileValidation';

export const runtime = 'nodejs';
export const maxDuration = 30; // 30 seconds timeout

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const provider = formData.get('provider') as string || 'removebg';

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Convert File to Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    console.log(`Processing image: ${file.name} (${file.size} bytes) with ${provider}`);

    // Check if API key is configured
    if (provider === 'removebg' && !process.env.REMOVE_BG_API_KEY) {
      return NextResponse.json(
        { error: 'Remove.bg API key is not configured. Please add REMOVE_BG_API_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    if (provider === 'clipdrop' && !process.env.CLIPDROP_API_KEY) {
      return NextResponse.json(
        { error: 'Clipdrop API key is not configured. Please add CLIPDROP_API_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    // Call appropriate API
    let result;
    if (provider === 'clipdrop') {
      result = await removeBackgroundFromClipdrop(buffer);
    } else {
      result = await removeBackgroundFromRemoveBg(buffer);
    }

    if (!result.success) {
      console.error(`${provider} API error:`, result.error);
      return NextResponse.json(
        { error: result.error || 'Failed to process image' },
        { status: 500 }
      );
    }

    console.log(`Successfully processed image with ${provider}`);

    // Return the processed image
    return new NextResponse(result.data, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="removed-bg-${file.name}"`,
      },
    });

  } catch (error) {
    console.error('Background removal error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process image' },
      { status: 500 }
    );
  }
}
