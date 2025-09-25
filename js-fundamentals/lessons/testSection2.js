let familySize = 2;
var plannedDistanceToDrive = 100

function recommendedCar(familySize, plannedDistanceToDrive) {
    if (familySize <= 4 && plannedDistanceToDrive < 200) {
        return "Tesla"
    } else if (familySize <= 4) {
        return "Toyota Camry"
    } else {
        return "Minivan"
    }

}