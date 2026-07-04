import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { Colors } from "@/constants/theme";

type GameCardProps = {
  gamename: string;
  totalRewards: number;
  finishedLevels: number;
};

export default function GameCard({
  gamename,
  totalRewards,
  finishedLevels,
}: GameCardProps) {
  const colors = Colors.dark;

  return (
    <View style={[styles.card, { backgroundColor: colors.card.background }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Image
            source={require("@/assets/images/lama.jpeg")}
            style={styles.iconImage}
            // contentFit="contain"
          />
          <Text style={[styles.title, { color: colors.text }]}>{gamename}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.infoRow}>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            total rewards {totalRewards}
          </Text>
          <View style={styles.textWithIcon}>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {totalRewards}
            </Text>
            <MaterialIcons
              name="diamond"
              size={18}
              color={colors.textSelected}
            />
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            finished Levels
          </Text>
          <View style={styles.textWithIcon}>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {finishedLevels}
            </Text>
            <MaterialIcons name="emoji-events" size={18} color="#e7ad39" />
          </View>
        </View>
      </View>

      <Pressable
        style={[styles.button, { backgroundColor: colors.card.button }]}
      >
        <Text style={styles.buttonText}>Details</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  body: {
    gap: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  infoText: {
    fontSize: 14,
  },
  button: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
  iconImage: {
    width: 50,
    height: 50,
  },
});
