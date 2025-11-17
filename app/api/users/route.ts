/**
 * API Route: /api/users
 *
 * Supports:
 *   GET  → Fetch all users from the "users" collection
 *   POST → Add a new user to the "users" collection
 */

import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import type { MongoClient } from "mongodb";

export async function GET() {
  // 1. Connect to MongoDB using the cached client promise
  const client: MongoClient = await clientPromise;

  // 2. Select your database (from .env.local)
  const db = client.db(process.env.MONGODB_DB);

  // 3. Fetch all users as an array
  const users = await db.collection("users").find().toArray();

  // 4. Return JSON response
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  // 1. Parse incoming request JSON
  const body = await req.json();

  // 2. Connect to MongoDB
  const client: MongoClient = await clientPromise;
  const db = client.db(process.env.MONGODB_DB);

  // 3. Insert new user document into "users" collection
  await db.collection("users").insertOne(body);

  // 4. Return success response
  return NextResponse.json({ success: true });
}
