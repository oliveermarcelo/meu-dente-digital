'use client';

import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

interface ImageComparisonProps {
  before: string;
  after: string;
}

export const ImageComparison = ({ before, after }: ImageComparisonProps) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-xl w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] max-w-lg mx-auto">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={before} alt="Antes" className="object-cover" />}
        itemTwo={<ReactCompareSliderImage src={after} alt="Depois" className="object-cover" />}
      />
    </div>
  );
};
