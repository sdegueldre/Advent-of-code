import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate, counter } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = [[testInput, 16]];

export function solve(input) {
    let cost = 0
    for (const pattern of input.trim().split("\n")) {
        const minLength = new Set(pattern).size - 1 || 1;
        length: for (let printLength = minLength; printLength <= pattern.length; printLength++) {
            const current = [...pattern.slice(0, printLength)];
            for (const [i, char] of pattern.islice(printLength).entries()) {
                if (char === "?") continue
                if (current[i%printLength] === "?") {
                    current[i%printLength] = char
                } else if (current[i%printLength] !== char) {
                    continue length
                }
            }
            cost += printLength
            break
        }
    }
    return cost
}
export const solution = 8023;
