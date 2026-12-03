import { chunk, zip } from "../../utils.js";

export const testCases = [
    [`101 301 501\n102 302 502\n103 303 503\n201 401 601\n202 402 602\n203 403 603`, 6],
]

export function solve(input) {
    return chunk(
        input.split("\n").map(l => l.split(/\s+/).filter(s => s !== "").map(n => +n)),
        3
    ).map(triplet => zip(...triplet))
        .flat()
        .map(tri => tri.sort((a, b) => a - b))
        .filter(([a, b, c]) => a + b > c)
        .length;
}

export const solution = 1577
