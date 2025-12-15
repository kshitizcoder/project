import { ThemeProvider } from "@/context/ThemeProvider";
import migration from "@/drizzle/migrations";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { Stack } from "expo-router";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { Suspense } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const DATABASE_NAME = "NotesApp";
const expoDb = openDatabaseSync(DATABASE_NAME);
const db = drizzle(expoDb);
const RootLayout = () => {
  const insets = useSafeAreaInsets();

  const { success, error } = useMigrations(db, migration);
  if (error) return <Text>Migration Error: {error.message}</Text>;
  if (!success) return <Text>Migrating...</Text>;
  return (
    <Suspense fallback={<ActivityIndicator size={"large"} />}>
      <SQLiteProvider
        databaseName={DATABASE_NAME}
        options={{ enableChangeListener: true }}
        useSuspense
      >
        <ThemeProvider>
          <View style={{ flex: 1, paddingTop: insets.top }}>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="(tabs)" />
            </Stack>
          </View>
        </ThemeProvider>
      </SQLiteProvider>
    </Suspense>
  );
};
export default RootLayout;
