function validateUnionType(value: any, allowedTypes: string[]): boolean {
    return allowedTypes.some(element => typeof value === element);
}