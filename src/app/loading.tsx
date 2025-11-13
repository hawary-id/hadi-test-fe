import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex h-screen justify-center items-center w-full">
      <Image
        src="/loader.gif"
        height={50}
        width={50}
        alt="Loading..."
        priority
      />
    </div>
  );
}
