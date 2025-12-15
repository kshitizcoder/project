import { useTheme } from "@/context/ThemeProvider";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";

import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const CheckListFab = () => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push("../addChecklist/addNewChecklist")}
      style={[
        styles.fab,
        {
          backgroundColor: theme.primary,
          bottom: insets.bottom,
          right: insets.right + 40,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 6,
        },
      ]}
    >
      <AntDesign name="plus" size={32} color={"#ffff"} />
    </TouchableOpacity>
  );
};

export default CheckListFab;
const styles = StyleSheet.create({
  fab: {
    width: 50,
    height: 50,
    padding: 10,
    position: "absolute",
  },
});
