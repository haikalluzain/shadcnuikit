import { PRODUCTS_DATA } from "@/data/ecommerce-pages";
import { ProductDetailView } from "@/components/dashboard/ecommerce/product-detail-view";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);
  const product =
    PRODUCTS_DATA.find((p) => p.id === numericId) ?? PRODUCTS_DATA[0]!;

  return <ProductDetailView product={product} />;
}
