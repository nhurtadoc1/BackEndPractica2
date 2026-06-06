import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let dB: Db;
const dbName = "backend";

export const connectMongoDB = async (): Promise<void> => {
  try {
    //const mongoUrl = `mongodb+srv://${process.env.USER_MONGO}:${process.env.USER_PASSWORD}@${process.env.MONGO_CLUSTER}.3ta2r.mongodb.net/?appName=${process.env.MONGO_APP_NAME}`;
    const mongoUrl = "mongodb+srv://nhurtadoc1:BackEndMongo707@unicluster0.okia9dm.mongodb.net/?appName=UniCluster0";

    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);
    console.log("Connected to mongodb at db " + dbName);
  } catch (error) {
    console.log("Error mongo: ", error);
  }
};

export const getDb = ():Db => dB;