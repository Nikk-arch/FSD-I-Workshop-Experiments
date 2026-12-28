import http from "node:http";

let students = [{ id: 1, name: "Aarav", age: 20 }];
let nextId = 2;

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error("Invalid JSON body")); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const parts = url.pathname.split("/").filter(Boolean);

  try {
    if (url.pathname === "/students" && req.method === "GET") {
      return send(res, 200, students);
    }

    if (url.pathname === "/students" && req.method === "POST") {
      const body = await readBody(req);
      if (typeof body.name !== "string" || !body.name.trim() ||
          !Number.isInteger(Number(body.age)) || Number(body.age) < 0) {
        return send(res, 400, { error: "Valid name and non-negative age are required" });
      }
      const student = { id: nextId++, name: body.name.trim(), age: Number(body.age) };
      students.push(student);
      return send(res, 201, student);
    }

    if (parts[0] === "students" && parts.length === 2 && ["PUT", "DELETE"].includes(req.method)) {
      const id = Number(parts[1]);
      const index = students.findIndex(student => student.id === id);
      if (!Number.isInteger(id) || index === -1) return send(res, 404, { error: "Student not found" });

      if (req.method === "PUT") {
        const body = await readBody(req);
        if (body.name !== undefined) {
          if (typeof body.name !== "string" || !body.name.trim()) return send(res, 400, { error: "Invalid name" });
          students[index].name = body.name.trim();
        }
        if (body.age !== undefined) {
          if (!Number.isInteger(Number(body.age)) || Number(body.age) < 0) return send(res, 400, { error: "Invalid age" });
          students[index].age = Number(body.age);
        }
        return send(res, 200, students[index]);
      }

      students.splice(index, 1);
      return send(res, 200, { message: "Student deleted" });
    }

    return send(res, 404, { error: "Route not found" });
  } catch (error) {
    return send(res, 400, { error: error.message });
  }
});

server.listen(3000, () => console.log("Server running at http://localhost:3000"));
