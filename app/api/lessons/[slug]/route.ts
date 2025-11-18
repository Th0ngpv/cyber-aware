import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params; // FIX

  const client = await clientPromise;
  const db = client.db("cyber-aware"); // 🔹 change to your DB name

  const lesson = await db.collection("lessons").findOne({ slug });

  if (!lesson) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  return NextResponse.json(lesson);
}