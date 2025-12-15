import { TextInput } from "react-native";
export type ChecklistItem = {
  id: string;
  text: string;
};

export type Checklist = {
  item: ChecklistItem;
  updateItemText: (id: string, text: string) => void;
  removeItem: (id: string) => void;
  inputRefs: React.RefObject<Record<string, TextInput | null>>;
};
