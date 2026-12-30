// Q7 (operation 7). Aruzhan changes the plan to premium and pays until 15 February 2027.
// This write must not be lost, so we wait for the majority of the servers.
const userId = ObjectId("6770a1b2c3d4e5f607182902");
const result = db.users.updateOne(
  { _id: userId },
  { $set: { "subscription.plan": "premium",
            "subscription.status": "active",
            "subscription.endsAt": ISODate("2027-02-15T00:00:00Z") } },
  { writeConcern: { w: "majority" } }
);
printjson(result);
printjson(db.users.findOne({ _id: userId }, { _id: 0, name: 1, subscription: 1 }));
