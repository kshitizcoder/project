import { useTheme } from "@/context/ThemeProvider";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

import React from "react";
import { StyleSheet, Text, View } from "react-native";
const Header = () => {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <View>
        <Text style={[styles.mainHeading, { color: theme.text }]}>
          All Tasks
        </Text>
      </View>
      <View style={styles.iconContainer}>
        <Feather name="search" size={28} color={theme.text} />
        <FontAwesome5 name="crown" size={28} color={"#FB9F24"} />
      </View>
    </View>
  );
};

export default Header;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 5,
  },
  iconContainer: {
    flexDirection: "row",
    gap: 25,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: "bold",
  },
});
