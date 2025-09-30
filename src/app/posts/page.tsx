"useclient"

import Link from "next/link";
import prisma from "../lib/db";

export default async function PostPage() {
  const posts = await prisma.post.findMany();

  return (
    <main className="flex flex-col item-center gap-y-4 pt-24 text-center ">
      <h1 className="text-3xl font-semibold ">
        All Posts(0)
        <ul className="border-t border b border-black/15 py-4 leading-4">
          {posts.map((post) => (
            <li
              key={post.id}
              className="flex items-center justify-between px-4"
            >
              <Link className="flex text-center" href={`posts/${post.title}`}>
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </h1>
    </main>
  );
}
