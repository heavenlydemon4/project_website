// funfacts.js - Add or update fun facts here
window.getFunFact = function(month, day) {
  const funFacts = [
    { month: 1, day: 1, fact: "New Year's Day is celebrated worldwide!" },
    { month: 1, day: 15, fact: "Wikipedia was launched in 2001." },
    { month: 2, day: 14, fact: "Valentine's Day is celebrated in many countries." },
    { month: 3, day: 14, fact: "Pi Day celebrates the mathematical constant π (pi)." },
    { month: 3, day: 17, fact: "St. Patrick's Day is celebrated in honor of Ireland's patron saint." },
    { month: 3, day: 20, fact: "The March equinox marks the beginning of spring in the Northern Hemisphere." },
    { month: 3, day: 21, fact: "International Day for the Elimination of Racial Discrimination is observed." },
    { month: 3, day: 22, fact: "World Water Day raises awareness about water-related issues." },
    { month: 3, day: 23, fact: "World Meteorological Day celebrates the establishment of the World Meteorological Organization." },
    { month: 3, day: 24, fact: "World Tuberculosis Day raises awareness about tuberculosis." },
    { month: 3, day: 25, fact: "International Day of Remembrance of the Victims of Triangle Shirtwaist Factory Fire." },
    { month: 4, day: 1, fact: "April Fools' Day is celebrated with pranks and jokes!" },
    { month: 4, day: 22, fact: "Earth Day is celebrated to support environmental protection." }, 
    { month: 4, day: 12, fact: "Yuri Gagarin became the first human in space in 1961." },
    { month: 5, day: 8, fact: "Victory in Europe Day (VE Day) marks the end of WWII in Europe, 1945." },
    { month: 6, day: 6, fact: "D-Day: Allied forces landed in Normandy in 1944." },
    { month: 7, day: 4, fact: "U.S. Independence Day is celebrated." },
    { month: 7, day: 20, fact: "Apollo 11 landed on the Moon in 1969!" },
    { month: 8, day: 15, fact: "Victory over Japan Day (VJ Day) marks the end of WWII, 1945." },
    { month: 8, day: 18, fact: "19th Amendment to the U.S. Constitution was ratified in 1920, granting women the right to vote." },
    { month: 9, day: 13, fact: "Super Mario Bros. was released in Japan in 1985!" },
    { month: 9, day: 11, fact: "Remembering the tragic events of September 11, 2001." },
    { month: 9, day: 21, fact: "International Day of Peace is observed." },
    { month: 10, day: 24, fact: "The United Nations was founded in 1945." },
    { month: 11, day: 9, fact: "The Berlin Wall fell in 1989." },
    { month: 12, day: 25, fact: "Christmas Day is celebrated in many countries!" },
    { month: 12, day: 10, fact: "The first Nobel Prizes were awarded in 1901." },
  ];
  for (const f of funFacts) {
    if (f.month === month && f.day === day) {
      return f.fact;
    }
  }
  return null;
};
