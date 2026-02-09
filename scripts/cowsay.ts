const message = process.argv.slice(2).join(" ") || "Moo!";

const border = "-".repeat(message.length + 2);
const cow = `
 ${border}
< ${message} >
 ${border}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`;

console.log(cow);
