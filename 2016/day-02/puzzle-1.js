import { readFileSync } from "fs"
import { zip, sum, constrain, chunk } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = chunk(testInput.trim().split("\n\n"), 2);

const offset = {
    R: [ 0,  1],
    L: [ 0, -1],
    U: [-1,  0],
    D: [ 1,  0],
};
const nums = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]
export function solve(input) {
    let pos = [1, 1];
    let combo = [];
    for(const line of input.split("\n")) {
        for (const move of line) {
            pos = zip(pos, offset[move]).map(sum).map(constrain(0, 2));
        }
        combo.push(nums[pos[0]][pos[1]]);
    }
    return combo.join("");
}

export const solution = "33444"
