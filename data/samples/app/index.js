// Small application: shows "Continue watching" and saves the current minute.
//   node --env-file=.env app/index.js
const { MongoClient, ObjectId } = require("mongodb");

const USER_ID = new ObjectId("6770a1b2c3d4e5f607182902"); // Aruzhan
const TITLE_ID = new ObjectId("6770a1b2c3d4e5f607182901"); // Interstellar

// Read (operation 3): unfinished titles of one user, latest first.
function getContinueWatching(db, userId) {
  return db.collection("watch_history")
    .find({ userId, completed: false })
    .project({ _id: 0, titleName: 1, progressMin: 1 })
    .sort({ lastWatchedAt: -1 })
    .limit(10)
    .toArray();
}

// Write (operation 2): save the minute. The first save creates the record.
async function saveProgress(db, userId, titleId, minute) {
  const title = await db.collection("titles").findOne({ _id: titleId });
  if (!title) throw new Error("There is no title with this id");
  if (minute < 0 || minute > title.durationMin) throw new Error("The minute is outside the movie");

  return db.collection("watch_history").updateOne(
    { userId, titleId },
    { $set: { progressMin: minute, completed: minute === title.durationMin, lastWatchedAt: new Date() },
      $setOnInsert: { titleName: title.name } },
    { upsert: true }
  );
}

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Copy .env.example to .env");
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    const db = client.db();
    console.log("Continue watching:");
    console.table(await getContinueWatching(db, USER_ID));

    const result = await saveProgress(db, USER_ID, TITLE_ID, 130);
    console.log(`Saved minute 130. Found: ${result.matchedCount}, created: ${result.upsertedCount}`);

    console.log("Continue watching after the save:");
    console.table(await getContinueWatching(db, USER_ID));
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exitCode = 1;
});
