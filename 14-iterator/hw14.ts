type sortType = "asc" | "desc";

type SortRule<T> = {
  key: keyof T;
  dir?: sortType;
};

function sortBy<T>(items: T[], rules: SortRule<T>[]): T[] {
  return items.toSorted((a, b) => {
    for (const { key, dir = "asc" } of rules) {
      const valA = a[key];
      const valB = b[key];

      let comparison = 0;
      if (typeof valA === "string" && typeof valB === "string") {
        comparison = valA.localeCompare(valB);
      } else if (valA < valB) {
        comparison = -1;
      } else if (valA > valB) {
        comparison = 1;
      }

      if (comparison !== 0) {
        return dir === "desc" ? -comparison : comparison;
      }
    }
    return 0;
  });
}

abstract class IIterator<T> {
  private position: number = 0;
  protected itemList: ItemList;

  current(): Item | undefined {
    return this.itemList.getItems()[this.position];
  }

  currentIndex(): number {
    return this.position;
  }

  hasNext(): boolean {
    return (
      this.currentIndex() < this.itemList.count() - 1 ||
      this.currentIndex() >= 0
    );
  }

  next(): Item | undefined {
    if (this.hasNext()) {
      this.position++;
      return this.itemList.getItems()[this.position];
    } else {
      return undefined;
    }
  }

  previous(): Item | undefined {
    if (this.hasNext()) {
      this.position--;
      return this.itemList.getItems()[this.position];
    } else {
      return undefined;
    }
  }
}

class Item {
  public static count = 0;
  public id: number = 0;

  constructor(
    public date: Date,
    public title: string,
  ) {
    Item.count++;
    this.id = Item.count;
  }
}

class ItemList {
  constructor(private readonly items: Item[]) {
    if (items.length !== 0) {
      this.items = items;
    } else {
      this.items = [];
    }
  }

  addItem(item: Item) {
    this.items.push(item);
  }

  getItems(): Item[] {
    return this.items;
  }

  count() {
    return this.items.length;
  }

  getIdIterator(type: sortType = "asc") {
    return new IdItemIterator(this, type);
  }

  getDateIterator(type: sortType = "asc") {
    return new DateItemIterator(this, type);
  }

  getIdDateItemIterator(typeId: sortType = "desc", typeDate: sortType = "asc") {
    return new IdDateItemIterator(this, typeId, typeDate);
  }
}

class IdItemIterator extends IIterator<Item> {
  constructor(itemList: ItemList, type: sortType = "asc") {
    super();
    this.itemList = new ItemList(
      sortBy<Item>(itemList.getItems(), [{ key: "id", dir: type }]),
    );
  }
}

class DateItemIterator extends IIterator<Item> {
  constructor(itemList: ItemList, type: sortType = "asc") {
    super();
    this.itemList = new ItemList(
      sortBy<Item>(itemList.getItems(), [{ key: "date", dir: type }]),
    );
  }
}

class IdDateItemIterator extends IIterator<Item> {
  constructor(
    itemList: ItemList,
    typeId: sortType = "asc",
    typeDate: sortType = "desc",
  ) {
    super();
    this.itemList = new ItemList(
      sortBy<Item>(itemList.getItems(), [
        { key: "date", dir: typeDate },
        { key: "id", dir: typeId },
      ]),
    );
  }
}

const iteList = new ItemList([]);
iteList.addItem(new Item(new Date("2026-12-14T10:00:00Z"), "title 1"));
iteList.addItem(new Item(new Date("2026-12-12T10:00:00Z"), "title 2"));
iteList.addItem(new Item(new Date("2026-12-01T10:00:00Z"), "title 12"));
iteList.addItem(new Item(new Date("2025-12-15T10:00:00Z"), "title 7"));
iteList.addItem(new Item(new Date(), "title 14"));

const iterator = iteList.getDateIterator("asc");
console.log(iteList.getItems());
iterator.next();
iterator.next();
console.log(iterator.current());
