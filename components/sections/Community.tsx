"use client";

import { motion } from "framer-motion";

export default function Community(){

return(

<section>

<div className="container">

<motion.h2

initial={{opacity:0}}

whileInView={{opacity:1}}

className="title">

ชุมชนบ้านท่าวัด

</motion.h2>

<p className="subtitle">

ชุมชนโบราณริมหนองหาร
ที่มีพัฒนาการต่อเนื่องตั้งแต่สมัยก่อนประวัติศาสตร์
ทวารวดี ขอม ล้านช้าง จนถึงปัจจุบัน

</p>

</div>

</section>

)

}