import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate, counter } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-2.test", import.meta.url), "utf-8");
export const testCases = [[testInput, 193050]];

export function solve(input) {
    return Object.entries(counter(input.trim().split("\n"))).sort(([_, a], [_2, b]) => a - b).slice(0,3).map(p => p[0]).reduce((a, v) => a * +v, 1);
}
export const solution = 163021374;
