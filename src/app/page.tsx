"use client";

import { PrimaryButton, Title } from "@/components";
import { Icons } from "@/utils/icons";

export default function Home() {
  return (
    <>
      <br />
      <PrimaryButton icon={<Icons.ArrowRight />}>Generate now</PrimaryButton>
      &nbsp;
      <PrimaryButton type="primary">Explore 3D Library</PrimaryButton>
    </>
  );
}
