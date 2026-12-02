export const testCases = [
    ["roygbv", 11],
    ["vbgyor", 30],
    ["vvvvvv", 35],
];

const tape = "roygbv"
export function solve(input) {
    let pos = 0;
    for (const instruction of input) {
        while (tape[++pos % tape.length] != instruction);
    }
    return pos;
}
export const solution = 3397;
