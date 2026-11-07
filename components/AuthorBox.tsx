import Link from "next/link";
import { author } from "@/lib/author";

export function AuthorAvatar({ size = 72 }: { size?: number }) {
  return (
    <span className="author__avatar" style={{ width: size, height: size, fontSize: size * 0.48 }} aria-hidden="true">
      A
    </span>
  );
}

export function AuthorBox() {
  return (
    <aside className="author" aria-label="About the author">
      <AuthorAvatar />
      <div>
        <p className="author__name">Written by {author.name}</p>
        <p className="author__role">{author.jobTitle}, {author.homeLocation}</p>
        <p className="author__bio">{author.short}</p>
        <Link href="/about/" className="author__more">More about Aly</Link>
      </div>
    </aside>
  );
}
