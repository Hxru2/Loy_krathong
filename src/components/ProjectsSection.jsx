import { useState } from "react";

export const ProjectsSection = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="project"
      className="relative py-24 px-4 flex flex-col items-center justify-center min-h-screen 
                 bg-gradient-to-b  overflow-hidden"
    >
      {/* แสงตกแต่ง */}
      <div className="absolute inset-0 bg-[url('https://png.pngtree.com/thumb_back/fh260/background/20210906/pngtree-loy-krathong-thai-festival-night-sky-background-image_789088.jpg')] bg-cover bg-center opacity-40 blur-sm"></div>

      <h2 className="relative text-5xl font-bold mb-10 text-center text-white drop-shadow-lg">
        🎑 Loy Krathong <span className="text-yellow-300">Wishes</span>
      </h2>

      {/* การ์ด */}
      <div
        className="relative w-[350px] h-[500px] cursor-pointer [perspective:1200px]"
        onClick={() => setFlipped(!flipped)}
      >
        <div
          className={`relative w-full h-full transition-transform duration-700 
                      [transform-style:preserve-3d] ${
                        flipped ? "[transform:rotateY(180deg)]" : ""
                      }`}
        >
          {/* ด้านหน้า */}
          <div className="absolute inset-0 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl 
                          flex flex-col items-center justify-center p-6 text-center 
                          [backface-visibility:hidden] shadow-2xl">
            <img
              src="https://blog-static.kkday.com/th/blog/wp-content/uploads/Yi-Peng-Festival-2025_pic-09.jpeg"
              alt="Loy Krathong"
              className="w-full h-52 object-cover rounded-2xl mb-4 shadow-md"
            />
            <h3 className="text-xl font-bold mb-3 text-yellow-300 drop-shadow-sm">
              🌕 สุขสันต์วันลอยกระทง 🎋
            </h3>
            <p className="text-blue-50 text-sm leading-relaxed">
              ขอให้นายสิทธิชัย ปักษา (พี่เบนซ์) สุขภาพแข็งแรง มีความสุขเยอะๆ 
              งานเข้ามาเยอะๆ แต่ไม่หนักจนเกินไป ใช้ชีวิตให้มีความสุข 
              ถ้าอะไรที่ไม่มีความสุขก็ขอให้ออกห่าง แล้วก็ยิ้มเยอะๆนะครับ เพราะว่าน่ารักดี 🥰
            </p>
            <p className="mt-5 text-xs opacity-70 text-white italic">
              (คลิกเพื่อพลิกการ์ด 💫)
            </p>
          </div>

          {/* ด้านหลัง */}
          <div className="absolute inset-0 bg-indigo-950/90 border border-white/30 rounded-3xl 
                          flex flex-col items-center justify-center p-6 text-center 
                          [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-2xl">
            <img
              src="/cup.jpg"
              alt="Cup"
              className="w-auto h-48 object-cover rounded-2xl mb-4 shadow-md"
            />
            <h3 className="text-2xl font-semibold mb-3 text-yellow-300">
              💬 อยากบอกว่า...
            </h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              ขอโทษน้า~ ที่เทศกาลไม่ได้อยู่ด้วย แต่ถึงปีนี้ไม่ได้อยู่ด้วยกัน 
              ปีต่อๆไปหรือว่าปีไหนๆ ผมก็อยากอยู่กับพี่ไปเรื่อยๆนะครับ ❤️  
              สุดท้ายนี้ก็อยากบอกว่าผมคิดถึงพี่นะครับ  
              แล้วก็ไม่ต้องกังวลเรื่องแชทนะครับ ผมเข้าใจว่าพี่ทำงาน  
              ดูแลสุขภาพด้วยนะครับ 😘
            </p>
            <p className="mt-4 text-xs opacity-70 italic text-gray-300">
              (คลิกอีกครั้งเพื่อกลับด้าน 🌙)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
