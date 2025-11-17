/**
 * This file extends the Node.js global object to store
 * a cached MongoDB client promise. 
 *
 * Purpose:
 *  - Next.js hot reloads API routes during development.
 *    Without caching, each reload creates a new MongoClient instance,
 *    which can quickly exceed the connection limit.
 *  - Using a global variable ensures only one MongoClient
 *    connection is used during development.
 */

import type { MongoClient } from "mongodb";

declare global {
  // _mongoClientPromise stores a Promise resolving to a connected MongoClient
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// Required to make this file a module and avoid global scope errors
export {};
