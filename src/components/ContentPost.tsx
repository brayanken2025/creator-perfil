import React from 'react';

interface ContentPostProps {
  date: string;
  imageUrl: string;
  profileImage: string;
  hasWatermark: boolean;
  type: 'image' | 'video';
}

const ContentPost: React.FC<ContentPostProps> = ({ date, imageUrl, profileImage, hasWatermark, type }) => {
  return (
    <div className="border-b border-gray-200 pb-6 w-full max-w-[660px] mx-auto">
      <div className="flex items-start">
        {/* Profile Image */}
        <div className="mr-3 shrink-0">
          <img 
            src={profileImage} 
            alt="Profile" 
            className="block w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
          />
        </div>
        
        {/* Post Header */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center gap-2">
            <div>
              <div className="flex items-center">
                <h3 className="font-bold">Adriana Rodrigues</h3>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="#1DA1F2" 
                  className="w-5 h-5 ml-1 shrink-0"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">@adriana_oficial</p>
            </div>
            <span className="text-sm text-gray-500 shrink-0">{date}</span>
          </div>
          
          {/* Post Content */}
          <div className="mt-3 relative w-full max-w-[560px]">
            {type === 'image' ? (
              <div className="relative w-full">
                <img 
                  src={imageUrl} 
                  alt="Post content" 
                  className="block w-full h-auto rounded-lg object-contain"
                />
                {hasWatermark && (
                  <span className="watermark text-white text-2xl font-semibold tracking-tight">Creator</span>
                )}
              </div>
            ) : (
              <div className="relative rounded-lg overflow-hidden w-full">
                {/* Video thumbnail with play button overlay */}
                <div className="relative">
                  <img 
                    src={imageUrl} 
                    alt="Video thumbnail" 
                    className="block w-full h-auto object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black bg-opacity-50 rounded-full p-4">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="white" 
                        viewBox="0 0 24 24" 
                        stroke="white" 
                        className="w-10 h-10"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" 
                        />
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                        />
                      </svg>
                    </div>
                  </div>
                  {hasWatermark && (
                    <span className="watermark text-white text-2xl font-semibold tracking-tight">Creator</span>
                  )}
                </div>
              </div>
            )}
            
            {/* Lock overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
              <div className="text-white flex flex-col items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  className="w-16 h-16"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                  />
                </svg>
                <p className="mt-2 font-medium">Conteúdo bloqueado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPost;