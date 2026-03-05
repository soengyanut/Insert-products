import { UploadResponse } from "../type/product-response";
import { Category, ProductRequest } from "../type/product-response";

// Fetch Data from API product
const baseAPI = process.env.NEXT_PUBLIC_API_URL;

//request fetch product list
export async function fetchAllProducts() {
  const data = await fetch(`${baseAPI}/api/v1/products`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const respsonse = await data.json();
  return respsonse;
}

export async function InsertProducts(product: FormData) {
  const data = await fetch(`${baseAPI}api/v1/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });
  return await data.json();
}
export async function uploadImageToServer(file: File): Promise<UploadResponse> {
  if (!baseAPI) throw new Error("NEXT_PUBLIC_API_URL is missing");

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${baseAPI}api/v1/files/upload`, {
    method: "POST",
    body: formData,
  });

  return await res.json();
}

//
export async function getCategories() {
  const res = await fetch(`${baseAPI}api/v1/categories`);

  return await res.json();
}
