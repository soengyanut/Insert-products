import React from "react";
import ProductForm from "./product-form";
import { getCategories } from "@/lib/data/product";
import ToastProvider from "../toast/page";

export default function ProductFormPage() {
  const cate = getCategories();
  return (
    <div className="container mx-auto p-4 w-100 border-1 shadow-md rounded-2xl mt-5">
      <ProductForm categories={cate} />
      <ToastProvider/>
    </div>
  );
}
