import { TriStateCheckbox } from "./CheckboxApp";
import type {itemsType} from "./useItemsData";
import {render, screen, fireEvent} from '@testing-library/react'
const items: itemsType[] = [
  { id: "1", label: "Child Checkbox 1" },
  { id: "2", label: "Child Checkbox 2" },
  { id: "3", label: "Child Checkbox 3" },
];
jest.mock("./useItemsData", () => ({
    useItemsData: () => items
}))

describe('checkbox test', () => {
    it('rendering', () => {
        render(<TriStateCheckbox />)
    });
    it('totalCheckbox', () => {
        render(<TriStateCheckbox />)
        const totalCheckbox = screen.getAllByRole('checkbox')
        expect(totalCheckbox.length).toBe(items.length+1);
    });
})