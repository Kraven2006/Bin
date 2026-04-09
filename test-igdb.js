const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const CLIENT_ID = "p0ocouzy93zjz97rik3enx6961gy8w";
const ACCESS_TOKEN = "ni5sn2isdvpf1upayuazboc62dxvbl";

async function testIGDB() {
  const res = await fetch("https://api.igdb.com/v4/games", {
    method: "POST",
    headers: {
      "Client-ID": "p0ocouzy93zjz97rik3enx6961gy8w",
      "Authorization": `Bearer ${"e3d484tw8yqt2texfgqksej0id5vyh"}`,
      "Content-Type": "text/plain"
    },
    body: "fields name, rating; limit 5;"
  });

  const data = await res.json();
  console.log(data);
}

testIGDB();