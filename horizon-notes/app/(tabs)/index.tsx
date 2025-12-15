// import FAB from "@/components/notes/FAB";
// import * as schema from "@/db/schema";
// import { notes as notesTable } from "@/db/schema";
// import { Ionicons } from "@expo/vector-icons";
// import { eq } from "drizzle-orm";
// import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
// import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
// import { useRouter } from "expo-router";
// import { useSQLiteContext } from "expo-sqlite";
// import React, { useState } from "react";
// import {
//   Alert,
//   FlatList,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export type Note = {
//   id: number;
//   title: string;
//   note: unknown;
//   createdAt: number | null;
// };

// export default function NotesListScreen() {
//   const [notes, setNotes] = useState<Note[]>([]);
//   // const [loading, setLoading] = useState(true);
//   const router = useRouter();
//   const db = useSQLiteContext();
//   const drizzleDb = drizzle(db, { schema });
//   useDrizzleStudio(db);

//   const { data } = useLiveQuery(drizzleDb.query.notes.findMany());

//   const deleteNote = async (noteId: number) => {
//     Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete",
//         style: "destructive",
//         onPress: async () => {
//           try {
//             await drizzleDb.delete(notesTable).where(eq(notesTable.id, noteId));
//           } catch (error) {
//             console.error("Error deleting note:", error);
//             Alert.alert("Error", "Failed to delete note");
//           }
//         },
//       },
//     ]);
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return (
//       date.toLocaleDateString() +
//       " " +
//       date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//     );
//   };

//   return (
//     <>
//       <View style={styles.container}>
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>My Notes</Text>
//           {/* <TouchableOpacity style={styles.newNoteButton} onPress={createNewNote}> */}
//           <Ionicons name="add" size={24} color="#fff" />
//           <Text style={styles.newNoteButtonText}>New Note</Text>
//           {/* </TouchableOpacity> */}
//         </View>

//         <FlatList
//           data={data}
//           keyExtractor={(item) => `${item.id}`}
//           contentContainerStyle={styles.listContainer}
//           renderItem={({ item }) => (
//             <TouchableOpacity
//               style={styles.noteCard}
//               onPress={() => router.push(`./editNotes/${item.id}`)}
//             >
//               <View style={styles.noteHeader}>
//                 <Text style={styles.noteDate}>{item.title}</Text>
//                 <TouchableOpacity
//                   style={styles.deleteButton}
//                   onPress={() => deleteNote(item.id)}
//                 >
//                   <Ionicons name="trash-outline" size={18} color="#E91E63" />
//                 </TouchableOpacity>
//               </View>
//               <Text style={styles.notePreview} numberOfLines={3}>
//                 {/* {item.preview || "Empty note..."} */}
//               </Text>
//             </TouchableOpacity>
//           )}
//         />
//         {/* )} */}
//       </View>
//       <FAB />
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff7e6",
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#fff7e6",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     backgroundColor: "#f6d57e",
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   newNoteButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#3F51B5",
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 8,
//     gap: 5,
//   },
//   newNoteButtonText: {
//     color: "#fff",
//     fontWeight: "600",
//   },
//   listContainer: {
//     padding: 10,
//   },
//   noteCard: {
//     backgroundColor: "#fff",
//     padding: 15,
//     borderRadius: 8,
//     marginBottom: 10,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   noteHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   noteDate: {
//     fontSize: 12,
//     color: "#666",
//   },
//   deleteButton: {
//     padding: 4,
//   },
//   notePreview: {
//     fontSize: 14,
//     lineHeight: 20,
//     color: "#333",
//   },
//   emptyState: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 40,
//   },
//   emptyStateText: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#666",
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateSubtext: {
//     fontSize: 14,
//     color: "#999",
//     textAlign: "center",
//     marginBottom: 24,
//   },
//   createFirstNoteButton: {
//     backgroundColor: "#3F51B5",
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   createFirstNoteText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 16,
//   },
// });

import FAB from "@/components/notes/FAB";
import * as schema from "@/db/schema";
import { notes as notesTable } from "@/db/schema";
import { Ionicons } from "@expo/vector-icons";
import { desc, eq, like } from "drizzle-orm";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// 1. Strict Typing for Stability
export type Note = {
  id: number;
  title: string;
  note: string | null; // Assuming note is stored as stringified JSON or text
  createdAt: number | null;
};

export default function NotesListScreen() {
  const router = useRouter();
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });

  // Enable Studio for debugging (Remove in production build via env var usually)
  useDrizzleStudio(db);

  const [searchQuery, setSearchQuery] = useState("");

  // 2. Optimized Query: Sort by Newest & Filter by Search
  // We use useMemo to prevent recreating the query object on every render
  const query = useMemo(() => {
    if (searchQuery.trim()) {
      return drizzleDb.query.notes.findMany({
        where: like(notesTable.title, `%${searchQuery}%`),
        orderBy: [desc(notesTable.createdAt)],
      });
    }
    return drizzleDb.query.notes.findMany({
      orderBy: [desc(notesTable.createdAt)],
      // Optional: Add limit: 50 here to support "Infinite Scroll" if you expect 10k+ notes
    });
  }, [searchQuery]);

  const { data, error } = useLiveQuery(query);

  const deleteNote = (noteId: number) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await drizzleDb.delete(notesTable).where(eq(notesTable.id, noteId));
          } catch (error) {
            console.error("Error deleting note:", error);
            Alert.alert("Error", "Failed to delete note");
          }
        },
      },
    ]);
  };

  // 3. UX: Better Date Formatting
  const formatDate = (timestamp: number | null) => {
    if (!timestamp) return "";
    const date = new Date(timestamp); // Assuming timestamp is stored correctly
    const now = new Date();

    // If today, show time only
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleDateString();
  };

  // 4. UX: Safe Content Preview
  const getPreview = (content: unknown) => {
    if (typeof content === "string") {
      // If it's rich text/html, strip tags (basic regex), otherwise return as is
      return content.replace(/<[^>]*>?/gm, "").substring(0, 60) + "...";
    }
    return "No additional text";
  };

  return (
    <>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Notes</Text>
          <Text style={styles.noteCount}>
            {data ? `${data.length} notes` : "..."}
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#666"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search titles..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
        </View>

        {/* List */}
        <FlatList
          data={data as Note[]}
          keyExtractor={(item) => `${item.id}`}
          contentContainerStyle={styles.listContainer}
          // 5. Performance Props for Large Lists
          initialNumToRender={10} // Render enough to fill screen
          maxToRenderPerBatch={10} // Limit batch rendering
          windowSize={5} // Reduce memory usage for off-screen items
          removeClippedSubviews={true} // Unmount off-screen items (Critical for Android)
          ListEmptyComponent={() => (
            <View style={styles.emptyState}>
              {searchQuery ? (
                <Text style={styles.emptyStateText}>
                  No matching notes found
                </Text>
              ) : (
                <>
                  <Text style={styles.emptyStateText}>No notes yet</Text>
                  <Text style={styles.emptyStateSubtext}>
                    Tap the + button to start writing
                  </Text>
                </>
              )}
            </View>
          )}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.noteCard}
              onPress={() => router.push(`./editNotes/${item.id}`)}
              activeOpacity={0.7}
            >
              <View style={styles.noteHeader}>
                <View style={styles.titleContainer}>
                  <Text style={styles.noteTitle} numberOfLines={1}>
                    {item.title || "Untitled Note"}
                  </Text>
                  <Text style={styles.noteDate}>
                    {formatDate(item.createdAt)}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteNote(item.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Easier to tap
                >
                  <Ionicons name="trash-outline" size={20} color="#E91E63" />
                </TouchableOpacity>
              </View>

              <Text style={styles.notePreview} numberOfLines={2}>
                {getPreview(item.note)}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
      <FAB />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7e6",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#f6d57e",
    borderBottomWidth: 1,
    borderBottomColor: "#e0c060",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#333",
  },
  noteCount: {
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    height: 45,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    color: "#333",
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 80, // Space for FAB
  },
  noteCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
    // Subtle shadow for better UI depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  noteHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    marginRight: 10,
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },
  noteDate: {
    fontSize: 12,
    color: "#888",
  },
  deleteButton: {
    padding: 4,
    opacity: 0.8,
  },
  notePreview: {
    fontSize: 14,
    lineHeight: 20,
    color: "#555",
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
});
