import { NextResponse } from "next/server";
import { getOrderById } from "@/lib/orders";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const token = new URL(request.url).searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing confirmation token." }, { status: 401 });
  }

  const saved = await getOrderById(id);

  if (!saved || saved.confirmationToken !== token) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  return NextResponse.json({ order: saved.order });
}
