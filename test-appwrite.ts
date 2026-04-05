import { Client, Account, ID } from "node-appwrite";

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject("69d1ee04000aab48d7eb")
    .setKey("standard_669052f38b00f784d4114261b0f8f9d68eb07d7f78171ec4d570ae43ad906d5bf0c9a0d3a16608850556063bf77bdb6fd19035a1746fce675fbe19dd82cff8ef1b1de1a5cbb4d11c0c77cd8b5e36309797344719473d887671d2e030bcfa53503883e8c4183052f50940543bad45a6759cedc702e0d12aea6291690d3c343a61");

const account = new Account(client);

async function test() {
    try {
        console.log("Trying to send Email OTP...");
        const session = await account.createEmailToken(ID.unique(), "testuser@example.com");
        console.log(session);
    } catch (error) {
        console.error("Error Appwrite:", error);
    }
}
test();
