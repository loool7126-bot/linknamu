import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-md px-8 pb-12 pt-14">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <Profile {...profile} />
      <ul className="mt-14 flex flex-col gap-6">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard id={link.id} title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
