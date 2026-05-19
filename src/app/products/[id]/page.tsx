import MainLayout from "@/layout/MainLayout";
import ProductDetail from "@/components/product-detail/ProductDetail";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const productId = parseInt(params.id, 10);
  return (
    <MainLayout>
      <ProductDetail productId={productId} />
    </MainLayout>
  );
}
