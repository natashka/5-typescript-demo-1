const user = {
    name: "Vasiliy",
    age: 8,
    skills: ['typescript', 'javascript']
};
function pickObjectKeys(obj, arr) {
    let newObj = {};
    for (let el of arr) {
        newObj[el] = obj[el];
    }
    return newObj;
}
const res1 = pickObjectKeys(user, ['age', 'skills']);
/*
{
  age: 8,
  skills: ['typescript', 'javascript']
}
*/
console.log(res1);
export {};
