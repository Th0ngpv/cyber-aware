import { MongoClient } from "mongodb";

// MongoDB connection URI from .env.local
const uri = process.env.MONGODB_URI!;
const options = {};

// Global variable to hold cached MongoClient across hot reloads
let client: MongoClient;

if (!global._mongoClientPromise) {
  // Create a new MongoClient and connect
  client = new MongoClient(uri, options);
  global._mongoClientPromise = client.connect();
}

// Use the cached promise
const clientPromise: Promise<MongoClient> = global._mongoClientPromise!;

// Export the promise for use in API routes
export default clientPromise;
