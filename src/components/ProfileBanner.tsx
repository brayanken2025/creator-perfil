import React from 'react';

const ProfileBanner: React.FC = () => {
  return (
    <div className="relative">
      {/* Banner Image */}
      <div 
        className="w-full h-64 sm:h-80 md:h-96 bg-cover bg-center relative overflow-hidden" 
        style={{ backgroundImage: "url('/files_4354913-2026-12-29T12-37-45-325Z-image.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black/20 pointer-events-none" />

        {/* Stats overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-end p-4 text-white font-medium text-sm drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
          <div className="flex items-center space-x-2 mr-4">
            <span className="inline-block">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                />
              </svg>
            </span>
            <span>185</span>
          </div>
          <div className="flex items-center space-x-2 mr-4">
            <span className="inline-block">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" 
                />
              </svg>
            </span>
            <span>158</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-block">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                />
              </svg>
            </span>
            <span>1.4k</span>
          </div>
        </div>
      </div>
      
      {/* Profile Photo Container - Positioned to overlap the banner */}
      <div className="mx-auto w-full max-w-[960px] px-4">
        <div className="flex flex-col sm:flex-row">
          {/* Profile Photo */}
          <div className="profile-photo -mt-24 sm:-mt-28 shrink-0">
            <img 
              src="/files_4354913-2026-12-29T12-41-34-394Z-image.webp" 
              alt="Adriana Rodrigues" 
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;