"use client";

import { buttonVariants } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/not-found.webp"
          alt="Not Found"
          width={563}
          height={450}
          className="w-96 select-none"
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
        />
        <p className="mt-3 px-4 text-center text-base md:px-0 md:text-lg">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className={buttonVariants({
            size: "sm",
            variant: "rainbow",
            className: "mt-5 flex items-center gap-2 text-xs",
          })}
        >
          <ChevronLeft />
          Go home
        </Link>
      </div>
    </div>
  );
}
