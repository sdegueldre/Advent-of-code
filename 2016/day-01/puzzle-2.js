import { mod, sum } from "../../utils.js";

export const testCases = [["R8, R4, R4, R8", 4]];

const facings = [
    [ 0,  1], // N
    [ 1,  0], // E
    [ 0, -1], // S
    [-1,  0], // W
];
export function solve(input) {
    const instructions = input.split(", ").map(i => [i[0], i.slice(1)]);
    const visited = new Set(["0,0"]);
    let pos = [0, 0];
    let facing = 0;
    for (const [dir, num] of instructions) {
        facing = mod(facing + (dir === "R" ? 1 : -1), 4);
        for (let i = 0; i < num; i++) {
            pos = pos.map((v, i) => v + facings[facing][i]);
            if (visited.has(pos.join())) {
                return sum(pos);
            }
            visited.add(pos.join());
        }
    }
}

export const solution = 163
