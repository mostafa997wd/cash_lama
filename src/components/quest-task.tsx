import { Colors } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StyleSheet, Text, View } from "react-native";

type QuestTaskProps = {
  title: string;
  description: string;
  status: "locked" | "done" | "in-progress";
};

export default function QuestTask({
  title,
  description,
  status,
}: QuestTaskProps) {
  const colors = Colors.dark;

  const getStatusIcon = () => {
    switch (status) {
      case "locked":
        return { name: "lock", color: "#888888" };
      case "done":
        return { name: "check-circle", color: "#77e244" };
      case "in-progress":
        return { name: "schedule", color: "#ffa500" };
    }
  };

  const statusIcon = getStatusIcon();

  return (
    <View
      style={[
        styles.taskContainer,
        { backgroundColor: colors.card.background },
      ]}
    >
      <View style={styles.contentWrapper}>
        <View style={styles.textContent}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text
            style={[styles.description, { color: colors.textSecondary }]}
            numberOfLines={2}
          >
            {description}
          </Text>
        </View>
        <View style={styles.statusIcon}>
          <MaterialIcons
            name={statusIcon.name as any}
            size={24}
            color={statusIcon.color}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskContainer: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#77e244",
  },
  contentWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContent: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
  statusIcon: {
    padding: 4,
  },
});
