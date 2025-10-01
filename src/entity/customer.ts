class Customer {
  __id: string;
  __name: string = "";
  __address: string = "";
  __active: boolean = true;

  constructor(id: string, name: string) {
    this.__id = id;
    this.__name = name;

    this.validate();
  }

  validate(): void {
    if (this.__name.length === 0) {
      throw new Error("Name is required!");
    }

    if (this.__id.length === 0) {
      throw new Error("Id is required!");
    }
  }

  changeName(newName: string): void {
    this.__name = newName;
    this.validate();
  }

  activate(): void {
    if (this.__address.length === 0) {
      throw new Error("Address is mandatory to activate the customer.");
    }

    this.__active = true;
  }

  deactivate(): void {
    this.__active = false;
  }
}
