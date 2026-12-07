    declare module 'sort-by' {
        type SortField<T> = keyof T | `-${string & keyof T}` | (string & {});

        function sortBy<T>(...fields: SortField<T>[]): (a: T, b: T) => number;
        export = sortBy;
    }