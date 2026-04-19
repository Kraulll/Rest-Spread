/* Task 1: Track Animal Sightings */
// TODO: Write a function with rest parameters to print sightings of different animals within the sanctuary. This function should accept an arbitrary number of animal names.
function logAnimalSightings (...animals)
{
	console.log(`Animal Sightings: ${animals}`);
}

logAnimalSightings("Lion", "rhino", "Giraffe");
/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];
// TODO: You are given two arrays of habitat names. Use the spread operator to combine them into a comprehensive list of protected areas within the sanctuary.
const combinedHabitats = [...forestHabitats, ...savannahHabitats];
console.log(`Combined Habitats: ${combinedHabitats}`);
/* Task 3: Update Conservation Status */
const rhinoStatus = {
	population: 500,
	status: "Endangered"
};
// TODO: You are given an object representing an animal's conservation status. Use the spread operator to update this status with new information, such as an increase in population or a change in habitat.
const updatedRhinoStatus = {
	...rhinoStatus,
	population: 520,
	status: "Vulnerable"
};
console.log(`Updated Rhino Status: ${updatedRhinoStatus}`);
/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
	name: "Leo",
	age: 5,
	species: "Lion"
};
// TODO: Duplicate an animal profile object using a shallow copy. Add genetic diversity information using the `genetics` property to this copy. Observe and explain how changes to nested properties affect both the original and the copied object.
const lionGeneticProfile = {
	...lionProfile,
	genetics: "Diverse"
};
console.log(`Original Lion Profile: ${lionProfile}`);
console.log(`Lion Genetic Profile:" ${lionGeneticProfile}`); 
/*
 * Observations:
 * TODO: Explain here.
 * Changing the `genetics` property in the copied object does not affect the original `lionProfile` object because the spread operator creates a shallow copy of the object. 
 * This means that top-level properties are duplicated and assigned new memory space, so modifying one does not affect the other.
 */

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
	waterQuality: "Good",
	foodSupply: {
		herbivores: "Abundant",
		carnivores: "Sufficient"
	}
};
const updatedEcosystemHealth = {...ecosystemHealth, foodSupply: {...ecosystemHealth.foodSupply, herbivores: "Plentiful"}};
console.log("Original Ecosystem Health:", ecosystemHealth);
console.log("Updated Ecosystem Health:", updatedEcosystemHealth);
// TODO: You are given an object with a nested structure detailing the ecosystem's health, including water quality and food supply. Perform a shallow copy and modify a nested property. Observe and explain how changes to nested properties affect both the original and the copied object.
/*
 * Observations:
 * TODO: Explain here.
 * Changing the property in a shallow copy of an object that contains nested objects will affect the original object because the spread operator only creates a shallow copy.
 * This means that while the top-level properties are duplicated, the nested objects are not duplicated but rather reference the same object in memory. 
 * Therefore, modifying a nested property in the copied object will also modify it in the original object since they both reference the same nested object.
 */
