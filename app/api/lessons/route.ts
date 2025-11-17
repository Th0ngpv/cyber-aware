/**
 * API Route: /api/lessons
 *
 * Supports:
 *   GET  → Fetch all lessons from the "lessons" collection
 *   POST → Add a new lesson to the "lessons" collection
 */

import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import type { MongoClient } from "mongodb";

export async function GET() {
  // 1. Connect to MongoDB using cached client
  const client: MongoClient = await clientPromise;

  // 2. Select your database
  const db = client.db(process.env.MONGODB_DB);

  // 3. Fetch all lessons as an array
  const lessons = await db.collection("lessons").find().toArray();

  // 4. Return lessons in JSON
  return NextResponse.json(lessons);
}

export async function POST(req: Request) {
  // 1. Parse incoming JSON from request body
  const body = await req.json();

  // 2. Connect to MongoDB
  const client: MongoClient = await clientPromise;
  const db = client.db(process.env.MONGODB_DB);

  // 3. Insert new lesson document
  await db.collection("lessons").insertOne(body);

  // 4. Return success response
  return NextResponse.json({ success: true });
}
