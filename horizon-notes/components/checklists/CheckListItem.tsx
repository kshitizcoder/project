import { useTheme } from "@/context/ThemeProvider";
import { Checklist } from "@/types/checklist";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CheckListItem = ({
  item,
  updateItemText,
  removeItem,
  inputRefs,
  setLastAddedId, // ✅ new prop
}: Checklist & { setLastAddedId: (id: string | null) => void }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.itemContainer, { backgroundColor: theme.background }]}>
      <View style={[styles.checkbox, { borderColor: theme.text }]} />
      <TextInput
        ref={(el) => {
          inputRefs.current[item.id] = el;
        }}
        style={[styles.itemInput, { color: theme.text }]}
        placeholder="Add item..."
        placeholderTextColor={theme.text}
        value={item.text}
        onChangeText={(text) => updateItemText(item.id, text)}
        onFocus={() => setLastAddedId(item.id)} // ✅ focus tracking
      />
      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <Text style={[styles.deleteText, { color: theme.text }]}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CheckListItem;

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderRadius: 4,
    marginRight: 10,
  },
  itemInput: {
    flex: 1,
    fontSize: 16,
  },
  deleteText: {
    fontSize: 18,
    paddingHorizontal: 5,
  },
});

// import { useTheme } from "@/context/ThemeProvider";
// import { Checklist } from "@/types/checklist";

// import React from "react";
// import {
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const CheckListItem = ({
//   item,
//   updateItemText,
//   removeItem,
//   inputRefs,
// }: Checklist) => {
//   const { theme } = useTheme();
//   return (
//     <View style={[styles.itemContainer, { backgroundColor: theme.background }]}>
//       <View style={[styles.checkbox, { borderColor: theme.text }]} />
//       <TextInput
//         ref={(el) => {
//           inputRefs.current[item.id] = el;
//         }}
//         style={[styles.itemInput, { color: theme.text }]}
//         placeholder="Add item..."
//         placeholderTextColor={theme.text}
//         value={item.text}
//         onChangeText={(text) => updateItemText(item.id, text)}
//       />
//       <TouchableOpacity onPress={() => removeItem(item.id)}>
//         <Text style={[styles.deleteText, { color: theme.text }]}>✕</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default CheckListItem;

// const styles = StyleSheet.create({
//   itemContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderRadius: 8,
//     paddingVertical: 8,
//     paddingHorizontal: 10,
//     marginBottom: 8,
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderWidth: 1,
//     borderRadius: 4,
//     marginRight: 10,
//   },
//   itemInput: {
//     flex: 1,
//     fontSize: 16,
//   },
//   deleteText: {
//     fontSize: 18,
//     paddingHorizontal: 5,
//   },
// });
