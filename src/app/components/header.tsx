import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between">
      <p>Logo</p>

      <div className="px-2 gap-10 text-xl ">
        <ul className=" gap-3 ">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/posts">Post</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
