'use client';

import {useState} from 'react';
import {Compass} from 'lucide-react';

export function HeroImage() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950">
        <Compass className="w-10 h-10 text-sky-400 mb-3" aria-hidden="true" />
        <p className="font-serif text-base font-semibold text-white">
          Leadership Style Knowledge Hub
        </p>
        <p className="text-xs text-slate-300 mt-1">EMTEK Leadership Training</p>
      </div>
    );
  }

  return (
    <img
      src="/images/hero-corporate-leadership.jpg"
      alt="Ilustrasi diskusi strategis pemimpin dan anggota tim di ruang kerja perusahaan media dan teknologi"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}
