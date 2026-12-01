const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const filepath = path.join(__dirname,"users.json")
function readUsers(){
    const data = fs.readFileSync(filepath, "utf8");
    return JSON.parse(data);
}
function writeUsers(users){
    fs.writeFileSync(filepath,JSON.stringify(users, null, 2))
}
async function getBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    if (body === "") {
        return {};
    }

    return JSON.parse(body);
}
function sendResponse(res, statuscode, data) {
    res.writeHead(statuscode,{
    "content-type": "application/json"
});
res.end(JSON.stringify(data));
}
const server = http.createServer(async(req, res)=>{
const method = req.method;
const urlParts = req.url.split("/")
if (method==="POST"&& req.url==="/user"){
    const newUser = await getbody(req);
    const users = readUsers();
    let emailexists = false;
    for(const id in users){
        if ( users[id].email=== newUser.email){
            emailexists = true;
            break;
        }
    }
    if (emailexists){
        return sendResponse (res,409,{
            message:"email already exists."
        });
    }
    let newId = 1;

while (users[newId]) {
    newId++;
}

users[newId] = {
    id: newId,
    name: newUser.name,
    age: newUser.age,
    email: newUser.email
};

writeUsers(users);

return sendResponse(res, 201, {
    message: "User added successfully."
});
}
if (method === "PATCH" && urlParts[1] === "user" && urlParts[2]) {

    const id = urlParts[2];
    const updateData = await getBody(req);
    const users = readUsers();

    if (!users[id]) {
        return sendResponse(res, 404, {
            message: "User ID not found."
        });
    }

    if (updateData.name !== undefined) {
        users[id].name = updateData.name;
    }

    if (updateData.age !== undefined) {
        users[id].age = updateData.age;
    }

    if (updateData.email !== undefined) {
        users[id].email = updateData.email;
    }

    writeUsers(users);

    return sendResponse(res, 200, {
        message: "User updated successfully."
    });
}
if (method === "DELETE" && urlParts[1] === "user" && urlParts[2]) {

    const id = urlParts[2];
    const users = readUsers();

    if (!users[id]) {
        return sendResponse(res, 404, {
            message: "User ID not found."
        });
    }

    delete users[id];

    writeUsers(users);

    return sendResponse(res, 200, {
        message: "User deleted successfully."
    });
}if (method === "GET" && req.url === "/user") {

    const users = readUsers();

    return sendResponse(res, 200, Object.values(users));
}
if (method === "GET" && urlParts[1] === "user" && urlParts[2]) {

    const id = urlParts[2];
    const users = readUsers();

    if (!users[id]) {
        return sendResponse(res, 404, {
            message: "User not found."
        });
    }

    return sendResponse(res, 200, users[id]);
}
return sendResponse(res, 404,{
    message:"Route not found."
});

    
});
server.listen(3000, () => {
    console.log("Server is running on port 3000");
});