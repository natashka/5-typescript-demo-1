let a = { a: 5, b: '', d: false };
let b = { a: 10, c: true, };
function difference(a, b) {
    const result = {};
    //const result: Record<string, unknown> = {};
    for (const key of Object.keys(a)) {
        if (!(Object.prototype.hasOwnProperty.call(b, key))) {
            result[key] = a[key];
        }
    }
    return result;
}
let v0 = difference(a, b);
console.log(v0);
export {};
