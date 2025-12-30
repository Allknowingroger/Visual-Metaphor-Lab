
import React from 'react';
import { AppStep } from '../types';

interface StepIndicatorProps {
  currentStep: AppStep;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const steps = [
    { key: AppStep.IDEEATE, label: 'Ideate' },
    { key: AppStep.SELECT, label: 'Choose' },
    { key: AppStep.GENERATE, label: 'Refine' },
    { key: AppStep.RESULT, label: 'Export' },
  ];

  const getStepIndex = (step: AppStep) => steps.findIndex(s => s.key === step);
  const currentIndex = getStepIndex(currentStep);

  return (
    <div className="flex items-center justify-center space-x-4 mb-12">
      {steps.map((step, idx) => (
        <React.Fragment key={step.key}>
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-500 ${
              idx <= currentIndex ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {idx + 1}
            </div>
            <span className={`text-sm hidden sm:inline ${
              idx <= currentIndex ? 'text-black font-semibold' : 'text-gray-400'
            }`}>
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`h-[1px] w-8 sm:w-16 transition-colors duration-500 ${
              idx < currentIndex ? 'bg-black' : 'bg-gray-200'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;
