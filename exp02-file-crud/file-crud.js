import { writeFile, readFile, appendFile, unlink, access } from "node:fs/promises";

const fileName = "notes.txt";

try {
  await writeFile(fileName, "FSD Workshop-I\n", "utf8");
  console.log("File created.");

  const original = await readFile(fileName, "utf8");
  console.log("Original content:\n" + original);

  await appendFile(fileName, "Learning Node.js file system module.\n", "utf8");
  const updated = await readFile(fileName, "utf8");
  console.log("Updated content:\n" + updated);

  await unlink(fileName);
  console.log("File deleted.");

  try {
    await access(fileName);
    console.log("Verification: file still exists.");
  } catch {
    console.log("Verification: notes.txt is no longer present.");
  }
} catch (error) {
  console.error("File operation failed:", error.message);
  process.exitCode = 1;
}
