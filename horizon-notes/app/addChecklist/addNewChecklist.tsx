import CheckListHeader from "@/components/checklists/CheckListHeader";
import CheckListItem from "@/components/checklists/CheckListItem";
import { useTheme } from "@/context/ThemeProvider";
import { ChecklistItem } from "@/types/checklist";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AddCheckListScreen: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: `${Date.now()}`, text: "" },
  ]);

  const titleInputRef = useRef<RNTextInput | null>(null);
  const inputRefs = useRef<Record<string, RNTextInput | null>>({});

  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  // Focus title when screen loads
  useEffect(() => {
    const timer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Focus newly added item
  useEffect(() => {
    if (lastAddedId && inputRefs.current[lastAddedId]) {
      const timer = setTimeout(() => {
        inputRefs.current[lastAddedId]?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [items, lastAddedId]);

  const addNewItem = useCallback(() => {
    const newId = `${Date.now()}`;
    setItems((prev) => [...prev, { id: newId, text: "" }]);

    setLastAddedId(newId);
  }, []);

  const updateItemText = useCallback((id: string, text: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text } : item))
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    delete inputRefs.current[id];
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <CheckListHeader />
        <View style={[styles.wrapper, { backgroundColor: theme.card }]}>
          {/* Title Input */}
          <View style={styles.titleContainer}>
            <TextInput
              ref={titleInputRef}
              style={[
                styles.titleInput,
                { color: theme.text, borderBottomColor: theme.border },
              ]}
              placeholder="No title"
              placeholderTextColor={theme.text}
              value={title}
              onChangeText={setTitle}
              onFocus={() => setLastAddedId(null)} // reset when focusing title
            />
          </View>

          {/* Checklist Items */}
          <FlatList
            data={items}
            renderItem={({ item }) => (
              <CheckListItem
                inputRefs={inputRefs}
                item={item}
                updateItemText={updateItemText}
                removeItem={removeItem}
                setLastAddedId={setLastAddedId}
              />
            )}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 300 }}
            ListFooterComponent={
              <TouchableOpacity onPress={addNewItem}>
                <Text style={[styles.addText, { color: theme.primary }]}>
                  + Add SubList
                </Text>
              </TouchableOpacity>
            }
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddCheckListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    paddingHorizontal: 14,
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 5,
    minHeight: "70%",
  },
  titleContainer: {
    marginTop: 12,
  },
  titleInput: {
    fontSize: 17,
    fontWeight: "600",
    borderBottomWidth: 0.5,
    paddingBottom: 8,
    marginBottom: 16,
  },
  addText: {
    fontSize: 18,
    fontWeight: "500",
  },
});
