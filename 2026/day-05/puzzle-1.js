import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = [[testInput, 4268]];

const preOps = {
    "[bksp]": n => +String(n).slice(0, -1) || 0,
    "[oct]": n => +n.toString(8),
    "*": a => n => n * a,
    "/": a => n => Math.floor(n / a),
    replace: (a, b) => n => +String(n).replaceAll(a, b),
    num: p => n => n*10+p,
}

export function solve(input) {
    const ops = []
    for (const button of input.trim().split(" ")) {
        if (button in preOps) {
            ops.push(preOps[button])
        } else {
            if ("/*".includes(button[1])) {
                ops.push(preOps[button[1]](+button[2]))
            } else if (button.includes("->")) {
                debugger;
                ops.push(preOps.replace(+button[1], +button[4]))
            } else {
                ops.push(preOps.num(+button[1]))
            }
        }
    }
    const q = [0]
    const seen = new Set([0])
    for (let i = 0; i < 3; i++) {
        for (const num of q.splice(0).flatMap(n => ops.map(op => op(n)))) {
            if (seen.has(num)) continue
            seen.add(num)
            q.push(num)
        }
    }
    return sum([...seen])
}
export const solution = 25445;
