import Image from "next/image";

export function Logo() {
  return (
    <Image
      src="/brand/samaycare_logo.png"
      alt="Samay Care — Making Healthcare Convenient"
      width={1442}
      height={350}
      priority
      sizes="(min-width: 640px) 200px, 182px"
      className="h-11 w-auto sm:h-12"
    />
  );
}
