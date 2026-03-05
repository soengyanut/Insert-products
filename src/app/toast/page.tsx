"use client";
import { ToastContainer, toast } from "react-toastify";

export default function ToastProvider() {
  const onSubmit = () => toast.success("Success!");

  return (
    <div>
      <ToastContainer />
    </div>
  );
}
