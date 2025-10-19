import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import "expo-router/entry";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Добро пожаловать в моё мини приложение!</Text>
      <Text style={styles.text}>
        Это главный экран приложения, созданного через Expo.
      </Text>

      <Link href="/profile" asChild>
        <Button title="Перейти к профилю →" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },
});
