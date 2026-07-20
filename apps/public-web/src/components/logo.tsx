import Image from "next/image";

export function PaqadLogo({ width = 148 }: { width?: number }) {
  return (
    <span className="inline-flex rounded-md bg-white p-1 shadow-sm ring-1 ring-black/5">
      <Image
        src="/brand/paqad-logo.png"
        alt="Paqad"
        width={width}
        height={Math.round(width * 0.32)}
        className="h-auto w-full object-contain"
        priority
      />
    </span>
  );
}
