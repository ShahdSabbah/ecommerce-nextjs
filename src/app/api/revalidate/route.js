import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { secret, productId } = body;

  const expectedSecret = process.env.REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { message: "Revalidation secret is not configured" },
      { status: 500 }
    );
  }

  if (secret !== expectedSecret) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("products", "max");

  if (productId) {
    revalidateTag(`product-${productId}`, "max");
  }

  return NextResponse.json({
    revalidated: true,
    productId: productId || null,
    now: Date.now(),
  });
}
