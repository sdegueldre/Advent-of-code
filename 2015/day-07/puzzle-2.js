import { readFileSync } from "fs";
import { assertEqual, sum, zip, product, logThrough, enumerate, extractLines, splitLines, queue } from "../../utils.js";

const testInput = readFileSync(new URL("./puzzle-2.test", import.meta.url), "utf-8");
export const testCases = [[[testInput, "d"], 72]];


export function solve(input, returnWire) {
    const wires = {b: 46065};
    const val = k => k.match(/\d+/) ? +k : wires[k]
    const q = queue(splitLines(input, " -> "));
    for (const [instruction, output] of q) {
        const idents = instruction.match(/[a-z]+/g);
        if (idents && !idents.every(i => i in wires)) {
            q.enqueue([instruction, output]);
            continue;
        }
        if (output in wires) continue;
        if (instruction.includes("AND")) {
            const [L, R] = instruction.split(" AND ");
            wires[output] = val(L) & val(R);
        } else if (instruction.includes("OR")) {
            const [L, R] = instruction.split(" OR ");
            wires[output] = val(L) | val(R);
        } else if (instruction.includes("LSHIFT")) {
            const [op, amt] = instruction.split(" LSHIFT ");
            wires[output] = (val(op) << amt) & 0xFFFF;
        } else if (instruction.includes("RSHIFT")) {
            const [op, amt] = instruction.split(" RSHIFT ");
            wires[output] = (val(op) >> amt) & 0xFFFF;;
        } else if (instruction.includes("NOT")) {
            const [_, op] = instruction.split("NOT ");
            wires[output] = (~val(op)) & 0xFFFF;
        } else if (instruction.match(/\d+/)) {
            wires[output] = +instruction;
        } else {
            wires[output] = wires[instruction];
        }
    }
    return wires[returnWire || "a"];
}

export const solution = undefined;
