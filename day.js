import { copyFileSync, existsSync, readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { argv } from "process";
import { assertEqual, getInput, submit } from "./utils.js";
import { createInterface } from "readline/promises";
import { pathToFileURL } from "url";
import { execFile } from "child_process";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
});
process.on("exit", () => rl.close());

if (argv.includes("--help") || argv.includes("-h")) {
    console.log(
        "Usage:\nnode runner.js <day> <year>\nday and year defaults to current day and current year"
    );
    process.exit();
}

const now = new Date();
const day = (argv[2] || now.getDate()).toString().padStart(2, "0");
const year = argv[3] || now.getFullYear().toString();

const dir = resolve(`./${year}/day-${day}`)

const parts = {
    "Part 1": `${dir}/puzzle-1.js`,
    "Part 2": `${dir}/puzzle-2.js`,
};

if (day === "25") {
    delete parts["Part 2"];
}

if (!existsSync(parts["Part 1"])) {
    console.log(`Couldn't find file "${parts["Part 1"]}", scaffolding.`);
    mkdirSync(dir, { recursive: true });
    copyFileSync(
        resolve(`./template.js`),
        `${dir}/puzzle-1.js`
    );
    writeFileSync(`${dir}/puzzle-1.test`, "")
    execFile("code", [resolve(`.`), `${dir}/puzzle-1.js`, `${dir}/puzzle-1.test`])
    process.exit();
}
for (const [part, file] of Object.entries(parts)) {
    console.log(part);

    const { solve, testCases, solution } = await import(pathToFileURL(file));
    for (const [input, expected] of testCases) {
        if (solve.length === 1 ? !assertEqual(await solve(input), expected) : !assertEqual(await solve(...input), expected)) {
            console.log("Some tests failed, aborting");
            process.exit();
        }
    }
    console.log("All tests passed.");
    console.time(part);
    const output = await solve(await getInput(year, day));
    console.timeEnd(part);
    if (solution !== undefined) {
        console.log("Checking against known solution.");
        assertEqual(output, solution);
    } else {
        console.log("Output:\n");
        console.log(output);
        if (!["", "y", "Y"].includes(await rl.question("Submit solution?"))) {
            continue;
        }
        const success = await submit(output, year, day, part.at(-1));
        if (!success) {
            process.exit();
        }
        console.log("Success!");
        if (part === "Part 1" && !existsSync(parts["Part 2"])) {
            console.log("Duplicating first solution");
            const p1 = readFileSync(file, "utf-8");
            writeFileSync(parts["Part 2"], p1.replace("puzzle-1.test", "puzzle-2.test"));
            copyFileSync(
                `${dir}/puzzle-1.test`,
                `${dir}/puzzle-2.test`,
            );
            execFile("code", [resolve(`.`), `${dir}/puzzle-2.js`, `${dir}/puzzle-2.test`])
            process.exit();
        }
    }
}
process.exit(); // Won't exit on its own because of readline interface being alive
