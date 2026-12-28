use("studentDB");

db.students.insertMany([
  { rollNo: "ECE101", name: "Aarav", age: 20, branch: "ECE" },
  { rollNo: "ECE102", name: "Diya", age: 21, branch: "ECE" },
  { rollNo: "ECE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "ECE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "ECE105", name: "Rohan", age: 23, branch: "IT" }
]);

print("All students:");
db.students.find({ rollNo: /^ECE10[1-5]$/ }).forEach(printjson);

print("Students older than 20:");
db.students.find({ rollNo: /^ECE10[1-5]$/, age: { $gt: 20 } }).forEach(printjson);

db.students.updateOne(
  { rollNo: "ECE102" },
  { $set: { age: 22 } }
);
print("Updated student:");
printjson(db.students.findOne({ rollNo: "ECE102" }));

db.students.deleteOne({ rollNo: "ECE104" });
print("Remaining experiment records:");
db.students.find({ rollNo: /^ECE10[1-5]$/ }).forEach(printjson);
