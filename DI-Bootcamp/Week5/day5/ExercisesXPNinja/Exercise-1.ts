type MappedType = number;

function mapType(value: number | string): MappedType {
    if (typeof value === "number") {
        return value * value;
    } else {
        return value.length;
    }
}