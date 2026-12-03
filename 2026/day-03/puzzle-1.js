import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate, chunk } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = chunk(testInput.split("\n\n"), 2).map(([g, r]) => [g, +r]);

export function solve(input) {
    const grid = input.split("\n").map(l => [...l]);
    const lines = grid.map((row, y) => {
        const res = []
        for (const [x, el] of row.entries()) {
            if (el === "#") res.push(x)
        }
        return res
    })
    let squares = 0
    for (const [y1, line] of lines.entries()) {
        for (const [i, x1] of line.entries()) {
            for (const x2 of line.islice(i + 1)) {
                const y2 = y1 + x2 - x1;
                if (!grid[y2]) continue
                squares += grid[y2][x1] === "#" && grid[y2][x2] === "#";
            }
        }
    }
    return squares;
}
export const solution = 316;
