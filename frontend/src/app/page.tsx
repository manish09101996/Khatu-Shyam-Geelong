import React from "react";
import { fetchBootstrapData } from "@/lib/api";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await fetchBootstrapData();
  return <HomeClient data={data} />;
}
