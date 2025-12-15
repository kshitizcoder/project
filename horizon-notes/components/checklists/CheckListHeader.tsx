import { useTheme } from "@/context/ThemeProvider";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
const CheckListHeader = () => {
  const { theme } = useTheme();
  const router = useRouter();
  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <View style={styles.wrapper}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconContainer}
        >
          <Feather name="arrow-left" size={30} color={theme.pure} />
        </TouchableOpacity>
        <Text style={[styles.newList, { color: theme.text }]}>
          New Checklist
        </Text>
      </View>
    </View>
  );
};

export default CheckListHeader;
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    height: 54,
    justifyContent: "center",
    gap: 30,
  },
  newList: {
    fontWeight: "700",
    fontSize: 17,
    marginLeft: 12,
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    justifyContent: "center",
  },
});
