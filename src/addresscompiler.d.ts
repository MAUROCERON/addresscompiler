declare namespace AddressCompiler {
  type Item = Address | Group;

  interface Address {
    name?: string | null;
    address: string;
  }

  interface Group {
    name: string;
    group: Address[];
  }
}

declare const AddressCompiler: {
  compile(addresses: AddressCompiler.Item | AddressCompiler.Item[]): string;
};

export = AddressCompiler;
