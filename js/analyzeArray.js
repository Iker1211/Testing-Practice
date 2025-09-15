export default function analyzeArray(array) {

    const initialValue = 0;

    return {
        average: array.reduce(
            (accumulator, currentValue) => accumulator + currentValue,
            initialValue,
            ) / array.length,
        min: Math.min(...array),
        max: Math.max(...array),
        length: array.length,
    }
}
