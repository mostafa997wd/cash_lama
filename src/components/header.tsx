import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { Image } from "expo-image";

export default function AppHeader() {
  const colors = Colors.dark;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.leftSection}>
        <Pressable accessibilityLabel="Menu" style={styles.iconButton}>
          <Image
            source={require("@/assets/images/hexagon.png")}
            style={styles.iconImage}
            contentFit="contain"
          />
        </Pressable>
        <Pressable accessibilityLabel="Search" style={styles.iconButton}>
          <Image
            source={require("@/assets/images/fire.png")}
            style={styles.iconImage}
            contentFit="contain"
          />
        </Pressable>
        <Pressable accessibilityLabel="Notifications" style={styles.iconButton}>
          <Image
            source={require("@/assets/images/thunderbolt.png")}
            style={styles.iconImage}
            contentFit="contain"
          />
        </Pressable>
      </View>

      <View style={styles.rightSection}>
        <Image
          source={require("@/assets/images/diamond.png")}
          style={styles.rightImage}
          contentFit="contain"
        />
        <Text style={[styles.label, { color: colors.text }]}>12000</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 80,
    paddingBottom: 10,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  iconButton: {
    padding: 6,
    borderRadius: 999,
  },
  iconImage: {
    width: 40,
    height: 40,
  },
  rightImage: {
    width: 40,
    height: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
});
