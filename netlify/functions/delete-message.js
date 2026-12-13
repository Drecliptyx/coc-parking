import { getStore } from "@netlify/blobs";
export default async (req, context) => {
    if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const { id } = await req.json();
    const store = getStore("guestbook");
    try {
        await store.delete(id);
        return new Response(JSON.stringify({ success: true }), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (e) {
        return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
};