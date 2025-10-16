console.log("This is executing");
function travelToMombasa( name, haskids,bornInMombasa) {
    console.log("Journey from Nairobi started");
    let haskids=true;
    if (haskids) {
        console.log("passed by the kids center");
    }else {
        console.log("passed by the town");
    }
    const bornInMombasa=true;
    if (!bornInMombasa) {
        return;
    }
    console.log("You are in Mombasa");
}

console.log ("this is also executing");
travelToMombasa()   



console.log("This is executing");
function travelToMombasa() {
    console.log("Journey from Nairobi started");
    let haskids=true;
    if (haskids) {
        console.log("passed by the kids center");
    }else {
        console.log("");
    }
     


}
