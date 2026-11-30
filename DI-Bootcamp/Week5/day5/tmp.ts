type Coordinate = [number, number, number];

let givenCoordinate: Coordinate = [14, 75, 26];

function distanceFromOrigin(coordinate: Coordinate): number {
    return Math.sqrt(
        coordinate[0] ** 2 +
        coordinate[1] ** 2 +
        coordinate[2] ** 2
    );
}

console.log(distanceFromOrigin(givenCoordinate));