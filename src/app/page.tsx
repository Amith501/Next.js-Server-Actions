"use client"
import Createpost from "./actions/actions";


export default function Home() {
  return (
    <form action={Createpost}>
      <input
        type="text"
        name="title"
        placeholder="Enter title"
        required
        className="border p-2"
      />
      <textarea
        name="content"
        placeholder="Enter content"
        required
        className="border p-2"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">
        Create Post
      </button>
    </form>
  );
}
