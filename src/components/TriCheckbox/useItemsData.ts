type itemsType = {
    id: string;
    label: string;
}

const items: itemsType[] = [
  { id: "1", label: "Child Checkbox 1" },
  { id: "2", label: "Child Checkbox 2" },
  { id: "3", label: "Child Checkbox 3" },
];
const useItemsData = ():itemsType[] => {
    return items;
}

export {
    useItemsData
}
export type {
    itemsType
}