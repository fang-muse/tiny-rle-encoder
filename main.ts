f=require("fs"),n=f.readdirSync("/input")[0]
f.writeFileSync("/output/"+n.slice(0,-2)+"out",f.readFileSync("/input/"+n,"utf8").split`\n`.slice(1,-1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join`\n`+"\n")
