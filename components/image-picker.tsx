import { Upload } from "lucide-react";
import React, { ChangeEvent, useRef, useState } from "react";

interface ImagePickerProps {
  defaultImage?: string;
}

export default function ImagePicker({
  defaultImage,
}: ImagePickerProps): React.ReactNode {
  const [pickedImage, setPickedImage] = useState<string | null>(
    defaultImage || null,
  );

  const [error, setError] = useState<string>("");

  const imageReference = useRef<HTMLInputElement>(null);

  const imageInputHandler = () => {
    imageReference.current?.click();
  };

  const imagePreviewHandler = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a PNG, JPG, or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      setPickedImage(fileReader.result as string);
    };

    fileReader.readAsDataURL(file);
  };

  return (
    <section className="w-full min-w-0 rounded-2xl sm:rounded-3xl border border-[#2A2419] bg-[#1D1912] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-4 flex items-center gap-2 sm:mb-6">
        <Upload
          size={20}
          className="shrink-0 text-primary"
        />

        <h3 className="text-lg font-semibold text-white sm:text-xl">
          Food Media
        </h3>
      </div>

      {/* Upload Area */}
      <button
        type="button"
        onClick={imageInputHandler}
        className="
          mb-4 flex w-full flex-col items-center justify-center
          rounded-xl sm:rounded-2xl
          border-2 border-dashed border-[#332D21]
          px-4 py-8 sm:px-6 sm:py-12 lg:py-14
          text-center
          transition-colors duration-300
          hover:border-[#F5A623]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[#F5A623]
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[#1D1912]
        "
      >
        <div className="mb-3 sm:mb-4 text-primary">
          <Upload
            size={36}
            strokeWidth={1.5}
            className="sm:h-12 sm:w-12"
          />
        </div>

        <p className="mb-1 text-sm font-bold text-white sm:text-base">
          Click to upload image
        </p>

        <p className="text-[10px] uppercase tracking-wide text-light sm:text-xs">
          PNG, JPG or WEBP (Max. 5MB)
        </p>
      </button>

      {/* Hidden Input */}
      <input
        type="file"
        name="image"
        ref={imageReference}
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={imagePreviewHandler}
      />

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="mb-4 text-xs text-red-400 sm:text-sm"
        >
          {error}
        </p>
      )}

      {/* Image Preview */}
      {pickedImage && (
        <div className="flex flex-wrap gap-3">
          <div className="relative aspect-square w-24 overflow-hidden rounded-xl border-2 border-[#F5A623] sm:w-28 md:w-32 lg:w-36">
            <img
              src={pickedImage}
              alt="Food preview"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
