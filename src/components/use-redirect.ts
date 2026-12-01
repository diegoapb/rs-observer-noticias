"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useRedirect(shouldRedirect: boolean, path: string): void {
  const router = useRouter();

  useEffect(() => {
    if (shouldRedirect) {
      router.replace(path);
    }
  }, [shouldRedirect, path, router]);
}
