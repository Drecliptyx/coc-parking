import { getStore } from "@netlify/blobs";
import { randomUUID } from "crypto"; // Node.js 原生生成ID
export default async (req, context) => {
    if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const messageData = await req.json();
    const key = messageData.id; // 直接用前端传过来的 ID 作为钥匙
    const store = getStore("guestbook");
    messageData.createdAt = Date.now();
    await store.setJSON(key, messageData);
    return new Response(JSON.stringify({ success: true }), {
        headers: { "Content-Type": "application/json" },
    });
};