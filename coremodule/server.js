const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {


    const data = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

    res.setHeader("Content-Type", "application/json");

    const { method, url } = req;

    // POST /user
    if (method === "POST" && url === "/user") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const user = JSON.parse(body);

            const ids = Object.keys(data.users);
            let exists = false;

            for (const id of ids) {
                if (data.users[id].email === user.email) {
                    exists = true;
                }
            }

            if (exists) {
                res.statusCode = 409;
                return res.end(JSON.stringify({
                    message: "Email already exists."
                }));
            }

            const id = data.nextId++;

            data.users[id] = {
                id: id,
                name: user.name,
                age: user.age,
                email: user.email
            };

            fs.writeFileSync("./users.json", JSON.stringify(data, null, 2));

            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "User added successfully."
            }));

        });

    }

    // PATCH /user/id
    else if (method === "PATCH" && url.startsWith("/user/")) {

        const id = url.split("/")[2];

        if (!data.users[id]) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User ID not found."
            }));
        }

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedData = JSON.parse(body);

            if (updatedData.name !== undefined) {
                data.users[id].name = updatedData.name;
            }

            if (updatedData.age !== undefined) {
                data.users[id].age = updatedData.age;
            }

            if (updatedData.email !== undefined) {
                data.users[id].email = updatedData.email;
            }

            fs.writeFileSync("./users.json", JSON.stringify(data, null, 2));

            res.end(JSON.stringify({
                message: "User updated successfully."
            }));

        });

    }

    // DELETE /user/id
    else if (method === "DELETE" && url.startsWith("/user/")) {

        const id = url.split("/")[2];

        if (!data.users[id]) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User ID not found."
            }));
        }

        delete data.users[id];

        fs.writeFileSync("./users.json", JSON.stringify(data, null, 2));

        res.end(JSON.stringify({
            message: "User deleted successfully."
        }));

    }

    // GET /user
    else if (method === "GET" && url === "/user") {

        res.end(JSON.stringify(data.users));

    }

    // GET /user/id
    else if (method === "GET" && url.startsWith("/user/")) {

        const id = url.split("/")[2];

        if (!data.users[id]) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User not found."
            }));
        }

        res.end(JSON.stringify(data.users[id]));

    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: "Not Found"
        }));
    }

});

server.listen(3001, () => {
    console.log("Server running on port 3001");
});