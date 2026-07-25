
export interface TechShirt {
    id: String,
    year: Number,
    img: String
}

const startYear = 2006
const endYear = 2026
const totalYears = endYear - startYear + 1

export const techShirtData: TechShirt[] = Array.from({ length: totalYears }, (_, index) => {
  const currentYear = startYear + index;
  
  return {
    id: index + 1 + 'tech', // IDs will start at 1 and increment
    year: currentYear,
    img: `src/assets/tech/${currentYear}.png` 
  };
})
