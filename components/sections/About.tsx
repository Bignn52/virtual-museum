"use client";

import { motion } from "framer-motion";

export default function About(){

return(

<section id="about">

<div className="container">

<motion.h2

initial={{opacity:0,y:30}}

whileInView={{opacity:1,y:0}}

transition={{duration:.7}}

className="title">

เกี่ยวกับโครงการ

</motion.h2>

<p className="subtitle">

Virtual Museum เพื่อเผยแพร่ความรู้ด้านโบราณคดี
ศิลปวัฒนธรรม และภูมิปัญญาท้องถิ่น
ของพิพิธภัณฑ์วัดกลางศรีเชียงใหม่
จังหวัดสกลนคร

</p>

</div>

</section>

)

}