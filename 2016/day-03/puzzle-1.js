export const testCases = [[`5 10 25\n1 2 3\n4 5 6`, 1]]

export function solve(input) {
    return input.split("\n")
        .map(l => l.split(/\s+/).filter(s => s !== "").map(n => +n))
        .map(tri => tri.sort((a, b) => a - b))
        .filter(([a, b, c]) => a + b > c)
        .length;
}

export const solution = 862
