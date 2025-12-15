import React from "react";
import { Text, View } from "react-native";

const Categories = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text style={""}>All</Text>
      <Text>Work</Text>
      <Text>Personal</Text>
    </View>
  );
};

export default Categories;
