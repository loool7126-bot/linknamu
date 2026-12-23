import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={208}
        height={208}
        priority
        className="h-52 w-52 rounded-full object-cover"
      />
      <h1 className="mt-8 text-2xl font-bold">{name}</h1>
      <p className="mt-3 text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
