import { useTheme } from "@/context/ThemeProvider";
import React from "react";
import { Button, View } from "react-native";

const SettingsScreen = () => {
  const { setTheme } = useTheme();

  return (
    <View>
      <View style={{ marginTop: 20 }}>
        <Button title="Light" onPress={() => setTheme("light")} />
        <Button title="Dark" onPress={() => setTheme("dark")} />
        {/* <Button title="Ocean" onPress={() => setTheme("ocean")} /> */}
      </View>
    </View>
  );
};

export default SettingsScreen;
