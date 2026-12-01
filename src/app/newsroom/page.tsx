import { Suspense } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { Newsroom } from "@/components/newsroom";

export default function NewsroomPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Newsroom />
    </Suspense>
  );
}
