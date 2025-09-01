import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
};

export const generateStreamToken = (userId) => {
  try {
    // ensure userId is a string
    const userIdStr = userId.toString();
    return streamClient.createToken(userIdStr);
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};


/*
Absolutely — you’re working on a chat app using Stream, and this file is your backend utility for interacting with the Stream Chat API.

Let me walk you through every line, deeply and clearly, so you understand exactly what this file does and how it fits into your chat app.

🔧 Purpose of This File
It initializes the Stream Chat client and provides two utility functions:

upsertStreamUser(userData) – to create/update a user in Stream Chat

generateStreamToken(userId) – to generate a token that allows a user to connect to Stream from the frontend

These functions are used during signup/login flows.


*/