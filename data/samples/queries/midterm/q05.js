// Q5 (operation 5). Can Aruzhan watch a movie now? The subscription must be active and not finished.
// subscription is an embedded document, so its fields are written with a dot.
const user = db.users.findOne(
  { $and: [
    { _id: ObjectId("6770a1b2c3d4e5f607182902") },
    { "subscription.status": "active" },
    { "subscription.endsAt": { $gt: new Date() } }
  ] },
  { _id: 0, name: 1, subscription: 1 }
);
print(user ? "Playback is allowed" : "Playback is not allowed");
printjson(user);
