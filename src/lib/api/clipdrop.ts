export async function removeBackgroundFromClipdrop(imageBuffer: Buffer) {
  try {
    const formData = new FormData();
    // Create a Blob with proper MIME type
    const blob = new Blob([imageBuffer], { type: 'image/png' });
    formData.append('image_file', blob, 'image.png');

    const response = await fetch('https://clipdrop-api.co/remove-background/v1', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.CLIPDROP_API_KEY || '',
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Clipdrop API error: ${errorText}`);
    }

    const buffer = await response.arrayBuffer();
    return {
      success: true,
      data: Buffer.from(buffer),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
