import { useTheme } from "@/context/ThemeProvider";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
const CompletedTasks = () => {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <View style={styles.headingContainer}>
        <Text style={[styles.mainHeading, { color: theme.text }]}>
          Completed Tasks
        </Text>
        <AntDesign name="arrow-down" size={28} color={theme.text} />
      </View>
      <View style={styles.todoContainer}>
        <View
          style={[
            styles.todoItem,
            { backgroundColor: theme.card, borderColor: "#6E61F3" },
          ]}
        >
          <MaterialIcons
            name="radio-button-checked"
            size={24}
            color={theme.border}
          />
          <Text style={[styles.todoText, { color: theme.border }]}>
            Learn Programming
          </Text>
        </View>
        <View
          style={[
            styles.todoItem,
            { backgroundColor: theme.card, borderColor: "#FF3B2D" },
          ]}
        >
          <MaterialIcons
            name="radio-button-checked"
            size={24}
            color={theme.border}
          />
          <Text style={[styles.todoText, { color: theme.border }]}>
            Study Math
          </Text>
        </View>
        <View
          style={[
            styles.todoItem,
            { backgroundColor: theme.card, borderColor: "#2D9FFF" },
          ]}
        >
          <MaterialIcons
            name="radio-button-checked"
            size={24}
            color={theme.border}
          />
          <Text style={[styles.todoText, { color: theme.border }]}>
            Study Math
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CompletedTasks;
const styles = StyleSheet.create({
  container: {
    marginTop: 25,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  mainHeading: {
    fontSize: 24,
    fontWeight: "bold",
  },
  todoContainer: {
    marginTop: 12,
    gap: 20,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 17,
    paddingHorizontal: 7,
    paddingVertical: 13,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    borderLeftWidth: 8,
  },
  todoText: {
    fontSize: 15,
    fontWeight: "500",
    textDecorationLine: "line-through",
  },
});
