export interface AstronomicalPositions {
  sun: number;
  moon: number;
  moonPhase: number;
  mercury: number;
  venus: number;
  mars: number;
  jupiter: number;
  saturn: number;
  zodiacSign: string;
  egyptianMonth: number;
  egyptianDay: number;
  metonicCycle: number;
  metonicMonth: number;
  sarosCycle: number;
  sarosMonth: number;
}

const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", 
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

export function calculateAstronomicalPositions(date: Date): AstronomicalPositions {
  const daysSinceEpoch = (date.getTime() - new Date(2000, 0, 1).getTime()) / (1000 * 60 * 60 * 24);
  
  const sunAngle = (daysSinceEpoch * 0.9856) % 360;
  const moonAngle = (daysSinceEpoch * 13.176358) % 360;
  const moonPhase = ((daysSinceEpoch % 29.53) / 29.53) * 360;
  
  const mercuryAngle = (daysSinceEpoch * 4.0923) % 360;
  const venusAngle = (daysSinceEpoch * 1.6021) % 360;
  const marsAngle = (daysSinceEpoch * 0.5240) % 360;
  const jupiterAngle = (daysSinceEpoch * 0.0831) % 360;
  const saturnAngle = (daysSinceEpoch * 0.0335) % 360;
  
  const zodiacIndex = Math.floor((sunAngle / 30)) % 12;
  
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const egyptianMonth = Math.floor(dayOfYear / 30);
  const egyptianDay = dayOfYear % 30;
  
  const epochDate = new Date(-500, 0, 1);
  const totalDays = (date.getTime() - epochDate.getTime()) / (1000 * 60 * 60 * 24);
  const lunarMonths = totalDays / 29.53;
  
  const metonicCycle = Math.floor(lunarMonths / 235);
  const metonicMonth = Math.floor(lunarMonths % 235);
  
  const sarosCycle = Math.floor(lunarMonths / 223);
  const sarosMonth = Math.floor(lunarMonths % 223);
  
  return {
    sun: sunAngle,
    moon: moonAngle,
    moonPhase,
    mercury: mercuryAngle,
    venus: venusAngle,
    mars: marsAngle,
    jupiter: jupiterAngle,
    saturn: saturnAngle,
    zodiacSign: ZODIAC_SIGNS[zodiacIndex],
    egyptianMonth,
    egyptianDay,
    metonicCycle,
    metonicMonth,
    sarosCycle,
    sarosMonth,
  };
}
