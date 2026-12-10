import { getStore } from "@netlify/blobs";

export default async (req, context) => {
    try {
        if (req.method !== "POST") {
            return new Response("Method Not Allowed", { status: 405 });
        }

        // 1. 获取传过来的数据
        const data = await req.json();

        // 2. 打开存储空间
        const store = getStore("module-data");

        // 3. 保存数据
        await store.setJSON("all-modules.json", data);

        return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        // 如果出错，把具体的错误信息打印出来，方便我们在浏览器里看到
        console.error("Save Error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
};