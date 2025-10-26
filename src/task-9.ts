interface Container<T> {
  items: T[];
  addItem: (item: T) => void;
  getItem: (index: number) => T;
}

const numberContainer: Container<number> = {
  items: [1, 2, 3],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

const stringContainer: Container<string> = {
  items: ["a", "b", "c"],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

function getLastElement<T>(container: Container<T>): T {
  return container.items[container.items.length - 1];
}

console.log(numberContainer.getItem(1));
stringContainer.addItem("e");
console.log(stringContainer.items);

console.log(getLastElement<number>(numberContainer));
