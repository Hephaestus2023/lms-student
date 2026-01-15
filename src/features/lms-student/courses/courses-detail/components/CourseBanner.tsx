'use client';
import React from 'react';
import Image from 'next/image';

type CourseBannerProps = {
  courseId: string;
  src: string;
  alt?: string;
};

const CourseBanner: React.FC<CourseBannerProps> = ({ src, alt = 'Banner' }) => {
  return (
    <div className="relative w-full overflow-hidden rounded-md shadow-lg border border-theme-primary">
      <Image
        src={src}
        width={1600}
        height={360}
        alt={alt}
        className="w-full object-cover object-center max-h-[300px]"
      />
    </div>
  );
};

export default CourseBanner;
