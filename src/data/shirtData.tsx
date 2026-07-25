
export interface Shirt {
    id: Number,
    year: Number,
    img: String
}

const startYear = 1980
const endYear = 2026
const totalYears = endYear - startYear + 1

export const bb10kShirtData: Shirt[] = Array.from({ length: totalYears }, (_, index) => {
  const currentYear = startYear + index;
  
  return {
    id: index + 1, // IDs will start at 1 and increment
    year: currentYear,
    img: `src/assets/${currentYear}.png` 
  }
})

// export const bb10kShirtData: Shirt[] = [
//   {id: 1, year: 1980, img: "src/assets/1980s.png" },
//   {id: 2, year: 1984, img: "src/assets/1984.png" },  
//   {id: 3, year: 1986, img: "src/assets/1986.png" },  
// ]