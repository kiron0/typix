import NotSupportImg from "@/assets/not-supported.webp";
import Image from "next/image";

export default function Mobile() {
  return (
    <div className="flex h-[90vh] w-full flex-col items-center justify-center">
      <Image
        src={NotSupportImg}
        alt="Not Supported"
        width={450}
        height={450}
        onContextMenu={(e) => e.preventDefault()}
        draggable={false}
        className="mx-auto mb-5 w-72 select-none"
      />
      <h1 className="text-center text-xl font-bold text-balance">
        This app is not supported on mobile devices.
      </h1>
    </div>
  );
}
