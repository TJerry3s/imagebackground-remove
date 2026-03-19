export async function removeBackgroundFromRemoveBg(imageBuffer: Buffer) {
  try {
    // Create a Blob from the buffer
    const blob = new Blob([imageBuffer], { type: 'image/png' });

    const formData = new FormData();
    // Use image_file (file upload) instead of image_file_b64
    formData.append('image_file', blob, 'image.png');
    formData.append('size', 'auto');

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': process.env.REMOVE_BG_API_KEY || '',
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Remove.bg API error: ${errorText}`);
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
