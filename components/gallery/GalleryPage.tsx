"use client";

import Link from "next/link";
import { artifacts } from "@/data/artifacts";

export default function GalleryPage(){

return(

<section className="min-h-screen bg-[#f8f5ef] py-28">

<div className="mx-auto max-w-7xl px-6">

<h1 className="mb-12 text-center text-5xl font-bold text-emerald-900">

โบราณวัตถุทั้งหมด

</h1>

<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

{artifacts.map(item=>(

<Link
key={item.id}
href={`/artifact/${item.id}`}
>

<div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-xl">

<div className="mb-5 flex h-56 items-center justify-center rounded-2xl bg-gray-100">

ภาพวัตถุ

</div>

<h2 className="text-xl font-bold">

{item.name}

</h2>

<p>

{item.period}

</p>

</div>

</Link>

))}

</div>

</div>

</section>

)

}