import { MongoClient, ServerApiVersion } from "mongodb";

const uri =
  "mongodb+srv://singhparth2107_db_user:Parth2107@cluster0.9h08g5h.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Connected Successfully");
  } finally {
    await client.close();
  }
}

run().catch(console.error);