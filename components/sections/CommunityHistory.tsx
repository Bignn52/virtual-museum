"use client";

import TTSButton from "@/components/ui/TTSButton";

export default function CommunityHistory() {
  const contentText = `บริบทชุมชนบ้านท่าวัด ตำบลเหล่าปอแดง อำเภอเมือง จังหวัดสกลนคร ประวัติศาสตร์ชุมชน : ก่อน พ.ศ. 2500 ชุมชนบริเวณริมฝั่งตะวันออกของหนองหารตอนใต้ ขึ้นอยู่กับการปกครองของตำบลท่าวัดซึ่งมีศูนย์กลางชุมชนอยู่ที่บ้านท่าวัด (ปัจจุบันคือบ้านท่าวัดเหนือ) มีขุนช้วนเป็นกำนันคนแรก ต่อมาเมื่อขุนช้วนถึงแก่กรรมลง ตำบลท่าวัดจึงถูกลดฐานะเป็นบ้านท่าวัดอยู่ในเขตปกครองของตำบลดงชนและต่อมาได้แยกจากตำบลดงชนมาขึ้นกับตำบลเหล่าปอแดง
  
  บ้านท่าวัดเป็นชุมชนโบราณขนาดใหญ่ ผู้คนใช้ชีวิตริมหนองน้ำหารนี้มาตั้งแต่สมัยก่อนประวัติศาสตร์ต่อเนื่องมายังสมัยวัฒนธรรมทวารวดี วัฒนธรรมขอม และวัฒนธรรมล้านช้าง ดังเห็นหลักฐานได้จากกลุ่มเสมาหินทรายและพระพุทธรูปหินทรายในรูปแบบศิลปะทวารวดี ฐานโยนีสัญลักษณ์ของสิ่งศักดิ์สิทธิ์จากศิลปะขอม ทั้งการขุดพบศิลาจารึกพระมหาพรหมเทโวโพธิสัตว์ที่เขียนด้วยตัวอักษรธรรมอีสานในสมัยวัฒนธรรมล้านช้าง จากหลักฐานดังกล่าวแสดงให้เห็นว่าบริเวณนี้เคยเป็นเมืองโบราณที่รุ่งเรืองมาก่อนสมัยรัตนโกสินทร์ตอนต้น บริเวณบ้านท่าวัดจึงกลายเป็นบ้านเมืองร้าง 
  
  การตั้งถิ่นฐานของชุมชนบ้านท่าวัดที่เห็นอยู่ในปัจจุบัน สันนิษฐานได้ว่าเกิดขึ้นเมื่อประมาณ 170 กว่าปีที่แล้ว โดยมีกลุ่มคนเชื้อสายลาวที่เป็นบรรพบุรุษของคนรุ่นปัจจุบันรวมตัวและกลับเข้ามาอาศัยตั้งถิ่นฐานที่บริเวณริมหนองหารตรงบ้านท่าวัดนี้ก่อนเป็นรุ่นแรก ต่อมาเริ่มมีคนจากถิ่นอื่น อย่างชาวญ้อ ชาวกะเลิง จากบ้านงิ้วด่อน และพวกกลุ่มผู้ไท โซ่ ลาว จากบ้านหนองผือ อพยพหนีความแห้งแล้งที่ติดต่อกันมายาวนานได้เข้ามาตั้งถิ่นฐานบ้านเรือน กลายเป็นชุมชนบ้านท่าวัดที่มีคนหลากหลายกลุ่มวัฒนธรรมและชาติพันธุ์อยู่ร่วมกันได้อย่างกลมกลืน`;

  return (
    <section id="community" style={{ background: "var(--bg)", padding: "96px 0" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="section-label">Community</span>
          <h2 className="section-title" style={{ textAlign: "center" }}>บริบทชุมชนบ้านท่าวัด</h2>
          <div className="divider" style={{ margin: "16px auto 0" }} />
          <p className="mt-4 text-gray-500">ตำบลเหล่าปอแดง อำเภอเมือง จังหวัดสกลนคร</p>
        </div>

        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(20px, 5vw, 48px) clamp(16px, 5vw, 52px)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Text Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{
                width: "48px", height: "48px",
                background: "rgba(30,92,69,.1)",
                color: "rgba(30,92,69,1)",
                borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M17 2v20"/><path d="M7 12v10"/><path d="M17 12H7"/><path d="M2 12h5"/><path d="M12 12v10"/><path d="M12 2h5v10"/><path d="M7 2h5v10"/></svg>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p style={{ fontSize: "1.05rem", lineHeight: 2.1, color: "var(--fg-muted)", textIndent: "2rem" }}>
                  <strong>ก่อน พ.ศ. 2500</strong> ชุมชนบริเวณริมฝั่งตะวันออกของหนองหารตอนใต้ ขึ้นอยู่กับการปกครองของตำบลท่าวัดซึ่งมีศูนย์กลางชุมชนอยู่ที่บ้านท่าวัด (ปัจจุบันคือบ้านท่าวัดเหนือ) มีขุนช้วนเป็นกำนันคนแรก ต่อมาเมื่อขุนช้วนถึงแก่กรรมลง ตำบลท่าวัดจึงถูกลดฐานะเป็นบ้านท่าวัดอยู่ในเขตปกครองของตำบลดงชนและต่อมาได้แยกจากตำบลดงชนมาขึ้นกับตำบลเหล่าปอแดง <span className="text-xs text-gray-400">(สำนักศิลปากรที่ 8 ขอนแก่น, 2565)</span>
                </p>

                <p style={{ fontSize: "1.05rem", lineHeight: 2.1, color: "var(--fg-muted)", textIndent: "2rem" }}>
                  <strong>&quot;บ้านท่าวัด&quot;</strong> เป็นชุมชนโบราณขนาดใหญ่ ผู้คนใช้ชีวิตริมหนองน้ำหารนี้มาตั้งแต่สมัยก่อนประวัติศาสตร์ต่อเนื่องมายังสมัยวัฒนธรรมทวารวดี วัฒนธรรมขอม และวัฒนธรรมล้านช้าง ดังเห็นหลักฐานได้จากกลุ่มเสมาหินทรายและพระพุทธรูปหินทรายในรูปแบบศิลปะทวารวดี ฐานโยนีสัญลักษณ์ของสิ่งศักดิ์สิทธิ์จากศิลปะขอม ทั้งการขุดพบศิลาจารึกพระมหาพรหมเทโวโพธิสัตว์ที่เขียนด้วยตัวอักษรธรรมอีสานในสมัยวัฒนธรรมล้านช้าง จากหลักฐานดังกล่าวแสดงให้เห็นว่าบริเวณนี้เคยเป็นเมืองโบราณที่รุ่งเรืองมาก่อนสมัยรัตนโกสินทร์ตอนต้น บริเวณบ้านท่าวัดจึงกลายเป็นบ้านเมืองร้าง
                </p>

                <p style={{ fontSize: "1.05rem", lineHeight: 2.1, color: "var(--fg-muted)", textIndent: "2rem" }}>
                  การตั้งถิ่นฐานของชุมชนบ้านท่าวัดที่เห็นอยู่ในปัจจุบัน สันนิษฐานได้ว่าเกิดขึ้นเมื่อประมาณ 170 กว่าปีที่แล้ว โดยมีกลุ่มคนเชื้อสายลาวที่เป็นบรรพบุรุษของคนรุ่นปัจจุบันรวมตัวและกลับเข้ามาอาศัยตั้งถิ่นฐานที่บริเวณริมหนองหารตรงบ้านท่าวัดนี้ก่อนเป็นรุ่นแรก ต่อมาเริ่มมีคนจากถิ่นอื่น อย่างชาวญ้อ ชาวกะเลิง จากบ้านงิ้วด่อน และพวกกลุ่มผู้ไท โซ่ ลาว จากบ้านหนองผือ อพยพหนีความแห้งแล้งที่ติดต่อกันมายาวนานได้เข้ามาตั้งถิ่นฐานบ้านเรือน กลายเป็นชุมชนบ้านท่าวัดที่มีคนหลากหลายกลุ่มวัฒนธรรมและชาติพันธุ์อยู่ร่วมกันได้อย่างกลมกลืน
                </p>
              </div>

              <div className="flex justify-start">
                <TTSButton text={contentText} />
              </div>
            </div>

            {/* Map Image side */}
            <div className="flex flex-col gap-4 items-center justify-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden bg-amber-50 shadow-inner relative flex items-center justify-center border border-amber-100">
                <img 
                  src="/images/map.jpg" 
                  alt="แผนที่ชุมชนบ้านท่าวัด" 
                  className="object-contain w-full h-full absolute inset-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<div class="flex flex-col items-center justify-center text-amber-800/50 gap-4"><svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg><span class="font-medium">รอใส่รูปภาพแผนที่ (map.jpg)</span></div>';
                  }}
                />
              </div>
              <div className="text-sm text-amber-700 bg-amber-100/50 px-4 py-2 rounded-full font-medium">
                แผนที่แสดงบริบทของชุมชนและหนองหาร
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}