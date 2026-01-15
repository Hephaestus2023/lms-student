'use client';
import { useMemo, useRef } from 'react';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { ICourse } from '@/types/Course';
import Link from 'next/link';
import Image from 'next/image';
import { placeholderImg, safeParseImages } from '@/utils/course/imageUtils';

interface CourseCardProps {
  course: ICourse;
  index: number;
}

const CourseCard = ({ course }: CourseCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { t } = useCourseTranslation();

  const imageSrc = useMemo(() => {
    const imgs = safeParseImages(course.image);
    return imgs[0] || placeholderImg;
  }, [course]);

  return (
    <div ref={cardRef} className="w-full">
      <Link href={`/courses/${course.id}`}>
        {/* Thumbnail */}
        <div
          className="
            group relative overflow-hidden rounded-sm
            backdrop-blur-xl bg-theme-surface border border-white/30
            shadow-md cursor-pointer
            transition-all duration-300 will-change-transform
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary
          "
        >
          <div className="relative h-48 overflow-hidden">
            <Image
              width={300}
              height={200}
              src={imageSrc}
              alt={course.title}
              className="
                absolute inset-0 w-full h-full object-cover
                transition-transform duration-500 ease-out
                group-hover:scale-105
              "
            />

            <div
              className="
                absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
                transition-[background] duration-300
              "
            />
          </div>

          {/* Content */}
          <div
            className="
              px-6 py-3 flex flex-col gap-2
              transition-transform duration-300
            "
          >
            <h3 className="text-lg font-semibold text-theme-primary line-clamp-1 transition-colors group-hover:text-theme-primary">
              {course.title}
            </h3>

            <p className="text-sm text-slate-600 line-clamp-2">{course.description}</p>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>
                {t('instructor')}: {course.full_name}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
