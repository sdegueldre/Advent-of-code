import { sum, mod } from "../../utils.js";

export const testCases = [
    ["R2, L3", 5],
    ["R2, R2, R2", 2],
    ["R5, L5, R5, R3", 12],
];

const facings = [
    [ 0,  1], // N
    [ 1,  0], // E
    [ 0, -1], // S
    [-1,  0], // W
];
export function solve(input) {
    return sum(input.split(", ")
        .reduce((acc, instruction) => {
            const [dir, num] = [instruction[0], instruction.slice(1)];
            acc.facing = mod(acc.facing + (dir === "R" ? 1 : -1), 4);
            acc.pos = acc.pos.map((v, i) => v + num * facings[acc.facing][i]);
            return acc;
        }, {
            pos: [0, 0],
            facing: 0,
        }).pos.map(coord => Math.abs(coord)))
}

export const solution = 279
