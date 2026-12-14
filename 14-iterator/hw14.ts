type sortType = "asc" | "desc";
abstract class IIterator<T> {
  private position: number = 0;
  protected itemList: ItemList;

  current(): Item | undefined {
    return this.itemList.getItems()[this.position];
  }

  currentIndex(): number {
    return this.position;
  }

  next(): Item | undefined {
    this.position++;
    return this.itemList.getItems()[this.position];
  }

  previous(): Item | undefined {
    this.position--;
    return this.itemList.getItems()[this.position];
  }
}

class Item {
  public static count = 0;
  public id: number = 0;

  constructor(public date: Date, public title: string) {
    Item.count++;
    this.id = Item.count;
  }
}

class ItemList {
  private items: Item[] = [];

  sortById(type: sortType = "asc") {
    switch (type) {
      case "desc":
        this.items.sort((a, b) => b.id - a.id);
        break;
      case "asc":
        this.items.sort((a, b) => a.id - b.id);
        break;
      default:
        throw new Error("Unknown sort type");
    }
  }

  sortByDate(type: sortType = "asc") {
    switch (type) {
      case "desc":
        this.items.sort((a, b) => a.date.getTime() - b.date.getTime());
        break;
      case "asc":
        this.items.sort((a, b) => b.date.getTime() - a.date.getTime());
        break;
      default:
        throw new Error("Unknown sort type");
    }

    this.items.sort((a, b) => {
      if (a.date.getTime() > b.date.getTime()) return 1;
      else if (a.date.getTime() > b.date.getTime()) return -1;
      else return 0;
    });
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
}

class IdItemIterator extends IIterator<Item> {

  constructor(itemList: ItemList, type:sortType = "asc") {
    super();
    itemList.sortById(type)
    this.itemList = itemList;
  }
}

class DateItemIterator extends IIterator<Item> {
  constructor(itemList: ItemList, type: sortType = "asc") {
    super();
    itemList.sortByDate(type);
    this.itemList = itemList;
  }
}

const iteList = new ItemList();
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

