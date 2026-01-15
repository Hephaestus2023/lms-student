import React from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';

interface Step {
  title: string;
  icon: React.ReactNode;
  description?: string;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
  variant?: 'default' | 'compact';
  className?: string;
  showConnectors?: boolean;
  completedColor?: string;
  activeColor?: string;
  inactiveColor?: string;
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  currentStep,
  variant = 'default',
  className,
  showConnectors = true,
  completedColor = 'bg-blue-600',
  activeColor = 'bg-blue-600',
  inactiveColor = 'bg-gray-400',
}) => {
  const { t: tCourse } = useCourseTranslation();
  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center relative">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={index}>
              {/* Step Container */}
              <div className="flex flex-col items-center relative z-10">
                {/* Step Circle */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-200',
                    isCompleted
                      ? `${completedColor} text-white shadow-md`
                      : isActive
                        ? `${activeColor} text-white shadow-md`
                        : `${inactiveColor} text-white`
                  )}
                >
                  {isCompleted ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <div className="w-5 h-5 flex items-center justify-center">{step.icon}</div>
                  )}
                </div>

                {/* Step Content */}
                <div className="text-center max-w-24">
                  <span
                    className={cn(
                      'text-sm font-medium block',
                      isCompleted || isActive ? 'text-gray-900' : 'text-gray-500'
                    )}
                  >
                    {tCourse(step.title)}
                  </span>
                </div>
              </div>

              {/* Connector Line */}
              {showConnectors && !isLast && (
                <div className="flex-1 h-0.5 mx-4 relative" style={{ top: '-18px' }}>
                  {/* Base line */}
                  <div className="w-full h-full bg-gray-200" />
                  {/* Completed line */}
                  {isCompleted && <div className="absolute top-0 left-0 w-full h-full bg-blue-600" />}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgress;
