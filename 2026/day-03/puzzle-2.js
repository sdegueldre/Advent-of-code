import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate, chunk } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-2.test", import.meta.url), "utf-8");
export const testCases = chunk(testInput.split("\n\n"), 2).map(([g, r]) => [g, +r]);

export function solve(input) {
    const grid = input.split("\n").map(l => [...l]);
    const lines = grid.map((row) => {
        const res = []
        for (const [x, el] of row.entries()) {
            if (el === "#") res.push(x)
        }
        return res
    })
    let squares = 0
    for (const [y1, line] of lines.entries()) {
        for (const x1 of line) {
            for (let [y2, l2] of lines.islice(y1).entries()) {
                const k = l2.findIndex(x2 => x2 > x1)
                if (k === -1) continue
                for (const x2 of l2.islice(k)) {
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    squares += grid[y1 + dx]?.[x1 - dy] === "#" && grid[y2 + dx]?.[x2 - dy] === "#";
                }
            }
        }
    }


    return squares;
}
export const solution = 1273;
