// src/app/actions/createPost.ts
"use server";

import prisma from "../lib/db";
import { revalidatePath } from "next/cache";

export default async function createPost(formData: FormData): Promise<void> {
  const title = formData.get("title");
  const content = formData.get("content");

  if (typeof title !== "string" || typeof content !== "string") {
    throw new Error("Invalid form data");
  }

  await prisma.post.create({
    data: {
      title,
      content,
    },
  });

  // Refresh the page (or specific route) so new posts show up
  revalidatePath("/"); 
}
