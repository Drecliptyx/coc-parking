import { getStore } from "@netlify/blobs";
export default async (req, context) => {
    if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const { id } = await req.json();
    const store = getStore("guestbook");
    const { blobs } = await store.list();
    const targetBlob = blobs.find(b => b.key === id);
    if (targetBlob) {
        await store.delete(targetBlob.key);
    }
    return new Response(JSON.stringify({ success: true }), {
        headers: { "Content-Type": "application/json" },
    });
};