
import React from 'react';

const FilmReelIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h.01M4 12h.01M4 18h.01M20 6h-.01M20 12h-.01M20 18h-.01M7 4v.01M12 4v.01M17 4v.01M7 20v-.01M12 20v-.01M17 20v-.01" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center py-4">
      <div className="flex items-center justify-center gap-4">
        <FilmReelIcon />
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-500">
            مولد نصوص Veo3 السينمائية
        </h1>
      </div>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        حوّل أفكارك البسيطة إلى نصوص فيديو سينمائية غنية مدتها 8 ثوانٍ. تحكم في كل التفاصيل من حركة الكاميرا والإضاءة إلى اللهجة العربية.
      </p>
    </header>
  );
};
