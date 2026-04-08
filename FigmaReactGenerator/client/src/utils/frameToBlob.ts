export function captureFrameAsBlob(
  videoElement: HTMLVideoElement,
  canvasElement: HTMLCanvasElement
): Promise<Blob | null> {
  return new Promise((resolve) => {
    const context = canvasElement.getContext('2d');
    if (!context) {
      resolve(null);
      return;
    }

    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;
    
    context.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);
    
    canvasElement.toBlob(
      (blob) => {
        resolve(blob);
      },
      'image/jpeg',
      0.8
    );
  });
}
