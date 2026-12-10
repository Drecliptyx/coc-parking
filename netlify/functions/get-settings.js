import { getStore } from "@netlify/blobs";

export default async (req, context) => {
    try {
        const store = getStore("module-data");
        const data = await store.get("site-settings.json", { type: "json" });
        return new Response(JSON.stringify(data || {}), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (e) {
        return new Response(JSON.stringify({}), { headers: { "Content-Type": "application/json" } });
    }
};