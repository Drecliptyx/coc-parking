import { getStore } from "@netlify/blobs";
export default async (req, context) => {
    const store = getStore("module-data");
    const data = await store.get("all-modules.json", { type: "json" });
    return new Response(JSON.stringify(data || []), {
        headers: { "Content-Type": "application/json" },
    });
};