// app/[id].tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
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
  TouchableOpacity,
  View,
} from "react-native";
import {
  RichEditor,
  RichToolbar,
  actions,
} from "react-native-pell-rich-editor";

export default function EditNoteScreen() {
  const editorRef = useRef<RichEditor>(null);
  const [colorType, setColorType] = useState<"text" | "highlight" | null>(null);
  const [noteContent, setNoteContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const { id } = useLocalSearchParams();
  const router = useRouter();
  const noteId = Array.isArray(id) ? id[0] : id;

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
  }, [noteId]);

  // Save note whenever content changes (with debouncing)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (noteContent.trim() !== "" || noteContent === "") {
        saveNote();
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [noteContent]);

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

  // Load note from AsyncStorage
  const loadNote = async () => {
    try {
      setIsLoading(true);
      if (noteId) {
        const savedNote = await AsyncStorage.getItem(noteId);
        if (savedNote) {
          const noteData = JSON.parse(savedNote);
          setNoteContent(noteData.content);
          // Set the content in the editor
          if (editorRef.current) {
            setTimeout(() => {
              editorRef.current?.setContentHTML(noteData.content);
            }, 100);
          }
        } else {
          // New note
          setNoteContent("");
        }
      }
    } catch (error) {
      console.error("Error loading note:", error);
      Alert.alert("Error", "Failed to load note");
    } finally {
      setIsLoading(false);
    }
  };

  // Save note to AsyncStorage
  const saveNote = async () => {
    try {
      if (noteId) {
        const noteData = {
          id: noteId,
          content: noteContent,
          lastModified: new Date().toISOString(),
          preview:
            noteContent.replace(/<[^>]*>/g, "").substring(0, 100) ||
            "Empty note...",
        };

        await AsyncStorage.setItem(noteId, JSON.stringify(noteData));
        console.log("Note saved successfully");
      }
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };

  // Manual save function
  const handleManualSave = async () => {
    await saveNote();
    Alert.alert("Success", "Note saved successfully!");
  };

  // Delete note
  const deleteNote = async () => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            if (noteId) {
              await AsyncStorage.removeItem(noteId);
              router.back();
            }
          } catch (error) {
            console.error("Error deleting note:", error);
            Alert.alert("Error", "Failed to delete note");
          }
        },
      },
    ]);
  };

  // Custom action handler for the toolbar
  const handleToolbarAction = (action: string) => {
    if (action === "textColor") {
      openColorModal("text");
      return;
    }
    if (action === "highlightColor") {
      openColorModal("highlight");
      return;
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
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Note</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleManualSave}
          >
            <Ionicons name="save-outline" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearButton} onPress={deleteNote}>
            <Ionicons name="trash-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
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
  backButton: {
    padding: 5,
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
