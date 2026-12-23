const text = "GREETINGS"
t="AEIOUY"
console.error("> text", text)
r = text.split("").reduce((a, v) => a + (t.indexOf(v) == -1 ? v : ""))
console.log(r);