import { useEffect, useRef } from "react";

interface Props {
  isActive: boolean;
  onFrame: (blob: Blob) => void;
}

export default function WebcamFeed({ isActive, onFrame }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isActive) return;

    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    });
  }, [isActive]);

  // Capture frames every 120ms
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      const video = videoRef.current;
      if (!video) return;

      const canvas = document.createElement("canvas");
      canvas.width = 224;
      canvas.height = 224;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(video, 0, 0, 224, 224);

      canvas.toBlob((blob) => {
        if (blob) onFrame(blob);
      }, "image/jpeg");
    }, 120);

    return () => clearInterval(interval);
  }, [isActive, onFrame]);

  return (
    <video
      ref={videoRef}
      autoPlay
      className="w-full rounded-xl border border-gray-700"
    />
  );
}
