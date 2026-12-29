// Creates the four collections of the streaming database with validators.
// Run on an empty database:
//   mongosh "mongodb://localhost:27017/streaming" schema/create_collections.js

// titles: movies in the catalogue. ratingAvg and ratingCount are computed values.
db.createCollection("titles", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["name", "releaseYear", "durationMin", "genres", "ratingAvg", "ratingCount"],
    properties: {
      name: { bsonType: "string", minLength: 1, maxLength: 200 },
      releaseYear: { bsonType: "number", minimum: 1900, maximum: 2030 },
      durationMin: { bsonType: "number", minimum: 1, maximum: 600 },
      genres: {
        bsonType: "array",
        minItems: 1,
        maxItems: 5,
        uniqueItems: true,
        items: { bsonType: "string", minLength: 1 }
      },
      ratingAvg: { bsonType: "number", minimum: 0, maximum: 10 },
      ratingCount: { bsonType: "number", minimum: 0 }
    }
  }},
  validationLevel: "strict",
  validationAction: "error"
});

// users: the current subscription is embedded, because it is read with the user.
db.createCollection("users", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["name", "email", "country", "subscription", "createdAt"],
    properties: {
      name: { bsonType: "string", minLength: 1 },
      email: { bsonType: "string", pattern: "^[^@ ]+@[^@ ]+\\.[^@ ]+$" },
      country: { bsonType: "string", minLength: 2 },
      subscription: {
        bsonType: "object",
        required: ["plan", "status", "endsAt"],
        properties: {
          plan: { enum: ["basic", "standard", "premium"] },
          status: { enum: ["active", "canceled", "expired"] },
          endsAt: { bsonType: "date" }
        }
      },
      createdAt: { bsonType: "date" }
    }
  }},
  validationLevel: "strict",
  validationAction: "error"
});

// watch_history: one document per user and title. titleName is a copy of titles.name.
db.createCollection("watch_history", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["userId", "titleId", "titleName", "progressMin", "completed", "lastWatchedAt"],
    properties: {
      userId: { bsonType: "objectId" },
      titleId: { bsonType: "objectId" },
      titleName: { bsonType: "string", minLength: 1, maxLength: 200 },
      progressMin: { bsonType: "number", minimum: 0, maximum: 600 },
      completed: { bsonType: "bool" },
      lastWatchedAt: { bsonType: "date" }
    }
  }},
  validationLevel: "strict",
  validationAction: "error"
});

// ratings: one score from 1 to 10 that a user gives to a title.
db.createCollection("ratings", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["userId", "titleId", "score", "createdAt"],
    properties: {
      userId: { bsonType: "objectId" },
      titleId: { bsonType: "objectId" },
      score: { bsonType: "number", minimum: 1, maximum: 10 },
      createdAt: { bsonType: "date" }
    }
  }},
  validationLevel: "strict",
  validationAction: "error"
});

print("Collections: " + db.getCollectionNames().sort().join(", "));
