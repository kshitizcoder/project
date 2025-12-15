import { useTheme } from "@/context/ThemeProvider";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

const CheckListTitle = ({}) => {
  const { theme } = useTheme();
  return (
    <View style={styles.titleContainer}>
      <TextInput
        placeholder="No title"
        style={[
          styles.input,
          { color: theme.text, borderBottomColor: theme.border },
        ]}
        placeholderTextColor={theme.text}
      />
    </View>
  );
};

export default CheckListTitle;
const styles = StyleSheet.create({
  titleContainer: {
    paddingLeft: 5,
    marginTop: 12,
  },

  input: {
    borderBottomWidth: 2,
    fontSize: 18,
    fontWeight: "500",
  },
});
