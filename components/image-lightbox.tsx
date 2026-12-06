"use client";

import React, {useEffect, useRef} from "react";
import Image from "next/image";
import {dictionary} from "@/resources/dictionary";

export type ImageLightboxProps = {
  images: string[];
  selectedIndex: number | null;
  onSelectIndex: (index: number | null) => void;
  altContext?: string;
};

export function ImageLightbox({
  images,
  selectedIndex,
  onSelectIndex,
  altContext,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectedImage =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < images.length
      ? images[selectedIndex]
      : null;

  function goToPrev() {
    if (selectedIndex === null || selectedIndex <= 0) return;
    onSelectIndex(selectedIndex - 1);
  }

  function goToNext() {
    if (selectedIndex === null || selectedIndex >= images.length - 1) return;
    onSelectIndex(selectedIndex + 1);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedImage && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!selectedImage && dialog.open) {
      dialog.close();
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function handleClose() {
      onSelectIndex(null);
    }

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onSelectIndex]);

  useEffect(() => {
    if (selectedIndex === null || !selectedImage) return;

    const currentIndex = selectedIndex;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        if (currentIndex > 0) {
          onSelectIndex(currentIndex - 1);
        }
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        if (currentIndex < images.length - 1) {
          onSelectIndex(currentIndex + 1);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, selectedImage, images.length, onSelectIndex]);

  return (
    <dialog
      ref={dialogRef}
      className={`backdrop:bg-gray-900/90 backdrop:backdrop-blur-sm bg-transparent fixed inset-0 z-50 m-0 w-full max-w-none h-full items-center justify-center p-4 sm:p-12 ${
        selectedImage ? "flex" : "hidden"
      }`}
      onClick={(event) => {
        if (event.target === dialogRef.current) onSelectIndex(null);
      }}
    >
      {selectedImage && selectedIndex !== null && (
        <>
          <div
            className="relative w-full h-full max-w-6xl flex items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              width={1920}
              height={1080}
              src={selectedImage}
              alt={altContext ? `${altContext} - Imagem ${selectedIndex + 1}` : "Expanded view"}
              className="max-w-full max-h-full object-contain rounded-md bg-white"
              priority
            />
            <button
              type="button"
              onClick={() => onSelectIndex(null)}
              className="absolute top-0 right-0 sm:-top-8 sm:-right-8 bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-colors backdrop-blur-sm cursor-pointer"
              aria-label={dictionary.gallery.closeModal}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {selectedIndex > 0 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goToPrev();
              }}
              className="fixed left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-colors backdrop-blur-sm cursor-pointer"
              aria-label={dictionary.gallery.previousImage}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
              </svg>
            </button>
          )}

          {selectedIndex < images.length - 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goToNext();
              }}
              className="fixed right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-colors backdrop-blur-sm cursor-pointer"
              aria-label={dictionary.gallery.nextImage}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
              </svg>
            </button>
          )}
        </>
      )}
    </dialog>
  );
}
