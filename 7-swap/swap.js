const obj = {
    a: 1,
    b: 2
};
function swapKeysAndValues(obj) {
    const newObj = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            newObj[value] = key;
        }
    }
    return newObj;
}
const res = swapKeysAndValues(obj);
export {};
//console.log(res);
/*
{
  1: 'a',
  2: 'b'
}
*/ 
