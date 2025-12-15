import CheckListFab from "@/components/checklists/CheckListFab";
import { useTheme } from "@/context/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";

const checklists = () => {
  const { theme } = useTheme();
  return (
    <>
      <View
        style={[styles.container, { backgroundColor: theme.background }]}
      ></View>
      <CheckListFab />
    </>
  );
};

export default checklists;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
  },
});
