import { readFileSync } from "fs";
import { chunk, counter, sum } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = chunk(testInput.trim().split("\n\n"), 2);

export function solve(input) {
    return sum(
        input.split("\n")
            .map(l => l.match(/(.*)\[(.*)\]/))
            .map(([_, nameId, checksum]) => {
                const parts = nameId.split("-");
                return {
                    id: +parts.pop(),
                    name: parts.join(""),
                    checksum,
                }
            })
            .map(({ id, name, checksum }) => {
                const counts = counter(name);
                return Object.entries(counts)
                    .sort(([charA, countA], [charB, countB]) => countB - countA || charA.localeCompare(charB))
                    .slice(0, 5)
                    .map(([char]) => char)
                    .join("") === checksum ? id : 0;

            })
    );
}

export const solution = 137896
