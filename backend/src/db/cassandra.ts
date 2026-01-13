import { Client } from "cassandra-driver";

const client = new Client({
    contactPoints: ["localhost"],
    localDataCenter: "datacenter1",
    keyspace: "shortener",
});

export default client;