"use client";

import { useRouter } from "next/navigation";
import { paintings } from "@/lib/paintings";
import { Button } from "@/components/ui/button";

// Opens a random painting's theme page.
export function SurpriseButton() {
  const router = useRouter();
  return (
    <Button
      size="lg"
      onClick={() => router.push(`/theme/${paintings[Math.floor(Math.random() * paintings.length)].id}`)}
    >
      Surprise me
    </Button>
  );
}
