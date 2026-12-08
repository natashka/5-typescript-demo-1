var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
// function allowFunc<T>(func:Predicate<T>) {
//     return (target:any, propertyKey: string) => {
//         let value:any;
//         const setter = function (newValue:any) {
//             if (func(newValue)) {
//                 value = newValue;
//             } else {
//                 console.log(`Condition is not working`);
//             }
//         };
//         const getter = function () {
//             return value;
//         }
//         Object.defineProperty(target, propertyKey, {
//             set:setter,
//             get:getter,
//         })
//     }
//  }
function allowFunc(predicate) {
    return function (target, propertyKey) {
        // Используем WeakMap, чтобы значения не утекали в память и были уникальны для каждого экземпляра
        const values = new WeakMap();
        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue) {
                if (predicate(newValue)) {
                    values.set(this, newValue);
                }
                else {
                    console.warn(`[Validation failed] Значение "${newValue}" отклонено для свойства "${String(propertyKey)}"`);
                }
            },
            enumerable: true,
            configurable: true,
        });
    };
}
class User {
    constructor() {
        this.age = 30;
    }
}
__decorate([
    allowFunc((a) => a > 0),
    __metadata("design:type", Number)
], User.prototype, "age", void 0);
const person = new User();
console.log(person.age); // 30
person.age = 0;
console.log(person.age); // 30
person.age = 20;
console.log(person.age); // 20
export {};
