
import React from 'react';

export const Skeleton: React.FC = () => {
  return (
    <div className="space-y-12 animate-pulse">
      {[1, 2, 3].map((n) => (
        <div key={n} className="border-b border-gray-200 pb-12">
          <div className="flex justify-between items-start mb-4">
            <div className="w-full">
              <div className="h-4 w-24 bg-gray-200 mb-4 rounded"></div>
              <div className="h-8 w-3/4 bg-gray-200 mb-6 rounded"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-100 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-100 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
