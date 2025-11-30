import React from "react";
import { Users, CheckCircle, Award } from "lucide-react"; // for icons


const Process = () => {
  return (
    <section className="relative z-20 -mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        
        {/* Box 1 */}
        <div className="bg-[#082542] text-white p-10 rounded-xl flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="bg-white/20 p-4 rounded-full mb-4">
            <Users size={40} />
          </div>
          <p className="text-lg font-semibold">Happy Clients</p>
          <h3 className="text-4xl font-bold mt-2">1000+</h3>
        </div>

        {/* Box 2 */}
        <div className="bg-[#082542] text-white p-10 rounded-xl flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="bg-white/20 p-4 rounded-full mb-4">
            <CheckCircle size={40} />
          </div>
          <p className="text-lg font-semibold">Projects Done</p>
          <h3 className="text-4xl font-bold mt-2">1800+</h3>
        </div>

        {/* Box 3 */}
        <div className="bg-[#082542] text-white p-10 rounded-xl flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="bg-white/20 p-4 rounded-full mb-4">
            <Award size={40} />
          </div>
          <p className="text-lg font-semibold">Win Awards</p>
          <h3 className="text-4xl font-bold mt-2">8</h3>
        </div>
      </div>
    </section>
  );
};

export default Process;
