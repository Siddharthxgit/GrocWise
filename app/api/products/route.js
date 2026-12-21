import { platforms, products } from "@/lib/products";

// Later, replace the sample data here with Prisma queries.
export async function GET() {
  return Response.json({ platforms, products });
}
