"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type HeroProductImage = {
  src: string;
  alt: string;
  label: string;
};

type HeroProductCarouselProps = {
  images: HeroProductImage[];
};

const AUTO_ROTATE_MS = 4500;
const MANUAL_HOLD_MS = 180000;
const ZOOM_BACKGROUND_SIZE = "340%";

export default function HeroProductCarousel({ images }: HeroProductCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotateDelay, setAutoRotateDelay] = useState(AUTO_ROTATE_MS);
  const [rotationResetToken, setRotationResetToken] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const dragStartX = useRef<number | null>(null);
  const activeImage = images[activeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || images.length < 2) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
      setAutoRotateDelay(AUTO_ROTATE_MS);
    }, autoRotateDelay);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    autoRotateDelay,
    images.length,
    prefersReducedMotion,
    rotationResetToken,
  ]);

  const goToPrevious = () => {
    setActiveIndex((currentIndex) => (currentIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
  };

  const handlePointerUp = (clientX: number) => {
    if (dragStartX.current === null) {
      return;
    }

    const swipeDistance = clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(swipeDistance) < 42) {
      return;
    }

    if (swipeDistance > 0) {
      goToPrevious();
    } else {
      goToNext();
    }
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    setAutoRotateDelay(MANUAL_HOLD_MS);
    setRotationResetToken((token) => token + 1);
  };

  const updateZoomOrigin = (clientX: number, clientY: number, bounds: DOMRect) => {
    const x = ((clientX - bounds.left) / bounds.width) * 100;
    const y = ((clientY - bounds.top) / bounds.height) * 100;

    setZoomOrigin({
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
    });
  };

  return (
    <div className="relative aspect-square select-none bg-[#f8fbff]">
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={activeIndex === index ? image.alt : ""}
          width={2000}
          height={2000}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain p-5 mix-blend-multiply transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8"
          sizes="(max-width: 1024px) 100vw, 48vw"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : undefined}
          draggable={false}
          style={{
            opacity: activeIndex === index ? 1 : 0,
            transform: activeIndex === index ? "scale(1)" : "scale(1.015)",
          }}
        />
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[#f8fbff] bg-no-repeat opacity-0 transition-opacity duration-150 ease-out"
        data-zoom-overlay
        style={{
          backgroundImage: `url("${activeImage.src}")`,
          backgroundPosition: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
          backgroundSize: ZOOM_BACKGROUND_SIZE,
          opacity: isZooming && !prefersReducedMotion ? 1 : 0,
        }}
      />

      <div
        className="absolute inset-0 z-20 touch-pan-y cursor-zoom-in"
        aria-label="Swipe laptop photos"
        onPointerDown={(event) => {
          dragStartX.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse" || prefersReducedMotion) {
            return;
          }

          setIsZooming(true);
          updateZoomOrigin(
            event.clientX,
            event.clientY,
            event.currentTarget.getBoundingClientRect(),
          );
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || prefersReducedMotion) {
            return;
          }

          setIsZooming(true);
          updateZoomOrigin(
            event.clientX,
            event.clientY,
            event.currentTarget.getBoundingClientRect(),
          );
        }}
        onPointerUp={(event) => {
          handlePointerUp(event.clientX);

          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={(event) => {
          dragStartX.current = null;

          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerLeave={() => {
          setIsZooming(false);
        }}
      />

      <div className="absolute inset-x-0 bottom-4 z-30 flex items-center justify-center gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show ${image.label}`}
            aria-current={activeIndex === index}
            onClick={() => handleDotClick(index)}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fbff] ${
              activeIndex === index
                ? "w-6 bg-slate-950"
                : "w-2 bg-slate-400/55 hover:bg-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
