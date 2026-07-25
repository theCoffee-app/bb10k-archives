
export interface sub40Shirt {
    id: String,
    year: Number,
    img: String
}

const startYear = 2013
const endYear = 2026
const totalYears = endYear - startYear + 1

export const sub40Data: sub40Shirt[] = Array.from({ length: totalYears }, (_, index) => {
  const currentYear = startYear + index;
  
  return {
    id: index + 1 + 'sub40', // IDs will start at 1 and increment
    year: currentYear,
    img: `src/assets/sub40/${currentYear}.png` 
  };
})