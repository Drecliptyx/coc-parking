import { getStore } from "@netlify/blobs";

export default async (req, context) => {
    if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    try {
        const data = await req.json();
        const store = getStore("module-data");
        await store.setJSON("site-settings.json", data);
        return new Response(JSON.stringify({ success: true }), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
};