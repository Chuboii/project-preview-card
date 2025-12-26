import { ProductCard } from "@/components/home";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-10">
      <ProductCard/>
    </div>
  );
}
