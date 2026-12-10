import { getStore } from "@netlify/blobs";

export default async (req, context) => {
    try {
        if (req.method !== "POST") {
            return new Response("Method Not Allowed", { status: 405 });
        }

        const data = await req.json();
        const store = getStore("module-data");

        // 如果前端发来的是分片数据 (包含 isChunked 标记)
        if (data.isChunked) {
            let existingData = [];
            // 如果不是第一个分片，先把之前存的数据取出来
            if (data.chunkIndex > 0) {
                const raw = await store.get("all-modules.json", { type: "json" });
                if (raw) existingData = raw;
            }

            // 将新分片的数据拼接在后面
            const newData = existingData.concat(data.chunk);
            await store.setJSON("all-modules.json", newData);

            return new Response(JSON.stringify({ success: true }), {
                status: 200, headers: { "Content-Type": "application/json" },
            });
        } else {
            // 如果是一次性发来的全量数据，直接覆盖保存
            await store.setJSON("all-modules.json", data);
            return new Response(JSON.stringify({ success: true }), {
                status: 200, headers: { "Content-Type": "application/json" },
            });
        }
    } catch (error) {
        console.error("Save Error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500, headers: { "Content-Type": "application/json" },
        });
    }
};