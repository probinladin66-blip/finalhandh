
import { getCollection } from "../../../lib/mongo";

export async function GET() {
  try {
    const col = await getCollection();
    const data = await col.find().toArray();
    return Response.json(data);
  } catch (e) {
    return Response.json([]);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const col = await getCollection();
    await col.insertOne(body);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false });
  }
}
