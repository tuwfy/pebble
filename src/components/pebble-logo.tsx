import Image from "next/image";

export function PebbleLogo({ height = 32 }: { height?: number }) {
  return (
    <Image
      src="/pebble-logo.png"
      alt="pebble"
      width={Math.round(height * 2.4)}
      height={height}
      priority
      className="logo-image"
    />
  );
}
