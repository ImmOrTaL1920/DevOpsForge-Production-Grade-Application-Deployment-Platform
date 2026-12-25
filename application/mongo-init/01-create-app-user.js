const appUsername = process.env.MONGO_APP_USERNAME;
const appPassword = process.env.MONGO_APP_PASSWORD;

if (!appUsername || !appPassword) {
    throw new Error("MongoDB application credentials are missing");
}

const appDatabase = db.getSiblingDB("nexacart");

appDatabase.createUser({
    user: appUsername,
    pwd: appPassword,
    roles: [
        {
            role: "readWrite",
            db: "nexacart"
        }
    ]
});

print("NexaCart application database user created successfully.");
