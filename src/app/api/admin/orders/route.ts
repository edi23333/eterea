import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/admin";
import { getOrders } from "@/lib/orders";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const orders = await getOrders();
  return NextResponse.json({ orders });
}
