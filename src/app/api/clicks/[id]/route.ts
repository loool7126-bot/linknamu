import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDocument = {
  _id: string;
  count: number;
};

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    await getDb()
      .collection<ClickDocument>("clicks")
      .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 503 },
    );
  }
}
