import * as schema from "@/db/schema";
import { notes } from "@/db/schema";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  RichEditor,
  RichToolbar,
  actions,
} from "react-native-pell-rich-editor";

export default function AddNoteScreen() {
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });
  const editorRef = useRef<RichEditor>(null);

  const [colorType, setColorType] = useState<"text" | "highlight" | null>(null);
  const [selectedStyles, setSelectedStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
  });
  const [title, setTitle] = useState<string>("");
  const [noteContent, setNoteContent] = useState("");
  const [noteId] = useState(() => `note_${Date.now()}`); // Unique ID for this note

  const textColors = ["#000000", "#E91E63", "#3F51B5", "#009688", "#FF9800"];
  const highlightColors = [
    "#FFFFFF",
    "#FFF59D",
    "#AED581",
    "#81D4FA",
    "#F8BBD0",
  ];

  // Load note when component mounts
  useEffect(() => {
    loadNote();
  }, []);

  // Save note whenever content changes (with debouncing)
  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     if (noteContent.trim() !== "") {
  //       saveNote();
  //     }
  //   }, 1000); // Save after 1 second of inactivity

  //   return () => clearTimeout(timeoutId);
  // }, [noteContent]);

  const openColorModal = (type: "text" | "highlight") => {
    setColorType(type);
  };

  const applyColor = (color: string) => {
    if (colorType === "text") {
      editorRef.current?.setForeColor(color);
    } else if (colorType === "highlight") {
      editorRef.current?.setHiliteColor(color);
    }
    setColorType(null);
  };

  // Save note to AsyncStorage
  const saveNote = async () => {
    try {
      // const noteData = {
      //   id: noteId,
      //   content: noteContent,
      //   lastModified: new Date().toISOString(),
      //   preview: noteContent.replace(/<[^>]*>/g, "").substring(0, 100), // Plain text preview
      // };

      // await AsyncStorage.setItem(noteId, JSON.stringify(noteData));

      await drizzleDb.insert(notes).values({
        title,
        note: noteContent,
      });

      // console.log("Note saved successfully");
    } catch (error) {
      console.error("Error saving note:", error);
      Alert.alert("Error", "Failed to save note");
    }
  };

  // console.log(title);

  // Load note from AsyncStorage
  const loadNote = async () => {
    try {
      const savedNote = await AsyncStorage.getItem(noteId);
      if (savedNote) {
        const noteData = JSON.parse(savedNote);
        setNoteContent(noteData.content);
        // Set the content in the editor
        if (editorRef.current) {
          editorRef.current.setContentHTML(noteData.content);
        }
      }
    } catch (error) {
      console.error("Error loading note:", error);
    }
  };

  // Manual save function (can be called by a save button)
  // const handleManualSave = async () => {
  //   await saveNote();
  //   Alert.alert("Success", "Note saved successfully!");
  // };

  // Clear note (optional)
  const clearNote = async () => {
    try {
      await AsyncStorage.removeItem(noteId);
      setNoteContent("");
      if (editorRef.current) {
        editorRef.current.setContentHTML("");
      }
      Alert.alert("Success", "Note cleared!");
    } catch (error) {
      console.error("Error clearing note:", error);
      Alert.alert("Error", "Failed to clear note");
    }
  };

  // Custom action handler for the toolbar
  const handleToolbarAction = (action: string) => {
    console.log("Action:", action);

    // Handle custom color actions
    if (action === "textColor") {
      openColorModal("text");
      return;
    }
    if (action === "highlightColor") {
      openColorModal("highlight");
      return;
    }

    // Update selected styles state based on the action
    if (action === actions.setBold) {
      setSelectedStyles((prev) => ({ ...prev, bold: !prev.bold }));
    } else if (action === actions.setItalic) {
      setSelectedStyles((prev) => ({ ...prev, italic: !prev.italic }));
    } else if (action === actions.setUnderline) {
      setSelectedStyles((prev) => ({ ...prev, underline: !prev.underline }));
    }
  };

  // Custom icon map with proper touch handling
  const iconMap = {
    textColor: ({ tintColor }: { tintColor: string }) => (
      <TouchableOpacity onPress={() => openColorModal("text")}>
        <Ionicons name="color-palette-outline" size={22} color={tintColor} />
      </TouchableOpacity>
    ),
    highlightColor: ({ tintColor }: { tintColor: string }) => (
      <TouchableOpacity onPress={() => openColorModal("highlight")}>
        <Ionicons name="color-fill-outline" size={22} color={tintColor} />
      </TouchableOpacity>
    ),
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      {/* Header with save button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Note</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.saveButton} onPress={saveNote}>
            <Ionicons name="save-outline" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearButton} onPress={clearNote}>
            <Ionicons name="trash-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ marginHorizontal: 12, backgroundColor: "#ffff" }}>
        <TextInput placeholder="noTitle" onChangeText={setTitle} />
      </View>
      <RichEditor
        ref={editorRef}
        placeholder="Write your note..."
        style={styles.editor}
        onChange={(html) => {
          setNoteContent(html);
        }}
        initialContentHTML={noteContent}
      />

      <View style={{ position: "relative" }}>
        <RichToolbar
          editor={editorRef}
          selectedButtonStyle={styles.selectedButton}
          actions={[
            actions.setBold,
            actions.setItalic,
            actions.setUnderline,
            actions.insertBulletsList,
            actions.insertOrderedList,
            "textColor",
            "highlightColor",
          ]}
          iconMap={iconMap}
          onPress={handleToolbarAction}
          style={styles.toolbar}
        />

        {/* 🎨 Modal for color palette */}
        <Modal
          visible={!!colorType}
          transparent
          animationType="fade"
          onRequestClose={() => setColorType(null)}
        >
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setColorType(null)}
          >
            <View
              style={styles.modalContainer}
              onStartShouldSetResponder={() => true}
            >
              <Text style={styles.modalTitle}>
                {colorType === "text" ? "Text Color" : "Highlight Color"}
              </Text>
              <FlatList
                data={colorType === "text" ? textColors : highlightColors}
                keyExtractor={(item) => item}
                numColumns={5}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.colorOption,
                      { backgroundColor: item },
                      item === "#FFFFFF" && styles.whiteColorOption,
                    ]}
                    onPress={() => applyColor(item)}
                  />
                )}
              />
            </View>
          </Pressable>
        </Modal>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7e6" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#f6d57e",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3F51B5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 5,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  clearButton: {
    backgroundColor: "#E91E63",
    padding: 6,
    borderRadius: 6,
  },
  editor: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    backgroundColor: "#fff",
    margin: 10,
  },
  toolbar: {
    backgroundColor: "#f6d57e",
    borderTopWidth: 1,
    marginBottom: 50,
    borderTopColor: "#ddd",
  },
  selectedButton: {
    backgroundColor: "#e6c15c",
    borderRadius: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    width: 250,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalTitle: {
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "600",
    fontSize: 16,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  whiteColorOption: {
    borderWidth: 2,
    borderColor: "#999",
  },
});
