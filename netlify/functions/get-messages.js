import { getStore } from "@netlify/blobs";
export default async (req, context) => {
    const store = getStore("guestbook");
    const { blobs } = await store.list();
    const messagePromises = blobs.map(async (blob) => {
        return await store.get(blob.key, { type: "json" });
    });
    const messages = await Promise.all(messagePromises);
    messages.sort((a, b) => a.createdAt - b.createdAt);
    return new Response(JSON.stringify(messages), {
        headers: { "Content-Type": "application/json" },
    });
};