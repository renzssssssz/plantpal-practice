console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];
plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

// Dry soil has moisture below 30, so the filter must check for a value less than 30.
function needsWater(list) {
  return list.filter((plant) => plant.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((plant) => plant.name));
