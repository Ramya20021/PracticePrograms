let w: string = "";

for (let r: number = 1; r <= 4; r++) {
    for (let c: number = 1; c <= 4; c++) {

        if (r == 1 || r == 4 || c == 1 || c == 4) {
            w += "* ";
        }
        else {
            w += "  ";
        }
    }
    w += "\n";
}

console.log(w);