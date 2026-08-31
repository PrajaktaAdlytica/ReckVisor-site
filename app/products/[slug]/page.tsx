import { notFound } from "next/navigation";
import { ProductPage } from "../../components";
import { productDetails } from "../../site-data";

type ProductSlug = keyof typeof productDetails;

export function generateStaticParams() {
  return Object.keys(productDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(slug in productDetails)) {
    return {};
  }

  const product = productDetails[slug as ProductSlug];
  return {
    title: `${product.eyebrow} | Rackvisor`,
    description: product.summary,
  };
}

export default async function ProductRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(slug in productDetails)) {
    notFound();
  }

  return <ProductPage productKey={slug as ProductSlug} />;
}
