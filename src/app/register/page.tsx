import { Suspense } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <RegisterForm />
    </Suspense>
  );
}
