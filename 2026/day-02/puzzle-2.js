import { counter } from "../../utils.js";

export const testCases = [
    ["rybryb", 32],
    ["vrvbvg", 33],
    ["groovyyoyo", 55],
    ["roygbvroygbvroygbv", 103],
];

export function solve(input) {
    const bank = counter(input)
    let pos = 0;
    while (Object.values(bank).some(Boolean)) {
        const tape = "oygbvroygbv".slice(pos % 6, pos % 6 + 6).reverse()
        for (const [i, char] of [...tape].entries()) {
            if (bank[char]) {
                pos += 6 - i
                bank[char]--
                break
            }
        }
    }
    return pos
}
export const solution = 5515;
