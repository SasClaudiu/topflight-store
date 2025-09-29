import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="container px-6 py-16 text-center">
      <h2 className="text-3xl font-bold tracking-tight mb-4">
        Product Not Found
      </h2>
      <p className="text-muted-foreground mb-8">
        The product you're looking for doesn't exist or has been removed.
      </p>
      <Button asChild>
        <Link href="/products">Back to Products</Link>
      </Button>
    </div>
  );
}
