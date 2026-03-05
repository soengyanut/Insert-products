import ProductForm from "../form/product-form";

import Link from "next/link";
export default function Dashboard() {
  return (
    <>  <h1> Product form </h1>
    <Link href="/form">Go to Product Form</Link>
    
    <ProductForm />
    </>
  
   
   
  );
}