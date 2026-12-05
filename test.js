import { existsSync, readdirSync } from "fs";
import { resolve } from "path";
import { assertEqual, getInput, shallowEqual } from "./utils.js";
import { pathToFileURL } from "url";

const __dirname = import.meta.dirname

let currentYear = "2015";
const report = {}
let toConvert = 0
while (existsSync(resolve(__dirname, currentYear))) {
    report[currentYear] = {}
    console.log(`Year ${currentYear}`)
    for (const currentDay of readdirSync(resolve(__dirname, currentYear))) {
        if (currentDay.match(/^day-(\d+)$/)) {
            report[currentYear][currentDay] = {}
            for (const part of ["puzzle-1.js", "puzzle-2.js"]) {
                let msg = `Day ${currentDay.match(/\d+/)[0]} part ${part[7]}`
                const filePath = resolve(__dirname, currentYear, currentDay, part)
                if (!existsSync(filePath)) continue
                let module;
                try {
                    module = await import(pathToFileURL(filePath));
                } catch (err) {
                    report[currentYear][currentDay][part] = "Error"
                    toConvert++
                    console.error(`${msg}: failed to import file, skipping.`)
                    continue
                }
                const { solve, testCases, solution } = module
                if (!solve) {
                    report[currentYear][currentDay][part] = "Missing"
                    console.error(`${msg}: no solve function exported, skipping`)
                    continue
                }
                const output = report[currentYear][currentDay][part] = { testsPassed: 0, testsFailed: 0 }
                for (const [input, expected] of testCases) {
                    if (solve.length === 1 ? shallowEqual(await solve(input), expected) : shallowEqual(await solve(...input), expected)) {
                        output.testsPassed++
                    } else {
                        output.testsFailed--
                    }
                }
                if (!output.testsFailed) {
                    delete output.testsFailed
                }
                const input = await getInput(currentYear, currentDay.match(/\d+/)[0])
                const start = Date.now()
                const result = await solve(input)
                let log = ""
                if (solution !== undefined) {
                    log += shallowEqual(result, solution) ? "Passed" : "Failed"
                } else {
                    log += `No exported solution. Output: ${result}`
                }
                output[part] = log + ` (${Date.now() - start}ms)`
                console.error(`${msg}: ${output[part]}`)
            }

        }
    }
    currentYear = `${+currentYear + 1}`
}
console.log(`Puzzles left to convert: ${toConvert}`)
process.exit() // FIXME why?
// console.log(report)
