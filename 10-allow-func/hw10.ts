type Predicate<T> = (value: T) => boolean;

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

function allowFunc<T>(predicate: Predicate<T>) {
    return function (target: Object, propertyKey: string | symbol) {
        // Используем WeakMap, чтобы значения не утекали в память и были уникальны для каждого экземпляра
        const values = new WeakMap<Object, T>();

        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue: T) {
                if (predicate(newValue)) {
                    values.set(this, newValue);
                } else {
                    console.warn(
                        `[Validation failed] Значение "${newValue}" отклонено для свойства "${String(propertyKey)}"`
                    );
                }
            },
            enumerable: true,
            configurable: true,
        });
    };
}

class User {
    @allowFunc((a: number) => a > 0)
    age: number = 30;
}

const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person.age); // 30

person.age = 20;
console.log(person.age); // 20