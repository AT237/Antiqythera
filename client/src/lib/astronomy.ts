import * as Astronomy from 'astronomy-engine';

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

function calculateGeocentricLongitude(body: Astronomy.Body, time: Astronomy.AstroTime): number {
  const geoVector = Astronomy.GeoVector(body, time, false);
  const ecliptic = Astronomy.Ecliptic(geoVector);
  return ecliptic.elon;
}

function getMoonPhase(time: Astronomy.AstroTime): number {
  const sunLon = calculateGeocentricLongitude(Astronomy.Body.Sun, time);
  const moonEcliptic = Astronomy.EclipticGeoMoon(time);
  let phase = moonEcliptic.lon - sunLon;
  if (phase < 0) phase += 360;
  return phase;
}

export function calculateAstronomicalPositions(date: Date): AstronomicalPositions {
  const time = new Astronomy.AstroTime(date);
  
  const sunAngle = calculateGeocentricLongitude(Astronomy.Body.Sun, time);
  
  const moonEcliptic = Astronomy.EclipticGeoMoon(time);
  const moonAngle = moonEcliptic.lon;
  const moonPhase = getMoonPhase(time);
  
  const mercuryAngle = calculateGeocentricLongitude(Astronomy.Body.Mercury, time);
  const venusAngle = calculateGeocentricLongitude(Astronomy.Body.Venus, time);
  const marsAngle = calculateGeocentricLongitude(Astronomy.Body.Mars, time);
  const jupiterAngle = calculateGeocentricLongitude(Astronomy.Body.Jupiter, time);
  const saturnAngle = calculateGeocentricLongitude(Astronomy.Body.Saturn, time);
  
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
