import { prisma } from "../lib/db";

export default async function createPost(formData: FormData) {
  const title = formData.get("title");
  const content = formData.get("content");

  if (typeof title !== "string" || typeof content !== "string") {
    throw new Error("Invalid form data");
  }

  await prisma.post.create({
    data: { title, content },
  });
}

