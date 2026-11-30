import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-1.test", import.meta.url), "utf-8");
export const testCases = [[testInput, 10]];

const conds = {
    '<': (a, b) => a < b,
    '<=': (a, b) => a <= b,
    '>': (a, b) => a > b,
    '>=': (a, b) => a >= b,
    '!=': (a, b) => a != b,
    '==': (a, b) => a == b,
}

export function solve(input) {
    const lines = input.trim().split("\n").map(l=> l.split(" "));
    const _registers = {}
    const registers = (n) => {
        _registers[n] ||= 0;
        return _registers[n];
    }
    let max = 0;
    for (const [regName, instruction, delta, _, left, cond, right] of lines) {
        if (conds[cond](registers(left), +right)) {
            _registers[regName] ||= 0;
            _registers[regName] += instruction == "inc" ? +delta : -delta;
            max = Math.max(max, _registers[regName])
        }
    }
    return max
}
export const solution = undefined;

