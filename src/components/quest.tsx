import { Colors } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import QuestTask from "./quest-task";

export type QuestData = {
  id: string;
  name: string;
  icon: string;
  reward: number;
  progress: number;
  totalTasks: number;
  tasks: {
    id: string;
    title: string;
    description: string;
    status: "locked" | "done" | "in-progress";
  }[];
};

type QuestProps = {
  quests: QuestData[];
};

export default function Quest({ quests }: QuestProps) {
  const colors = Colors.dark;

  const renderQuestCard = (quest: QuestData) => {
    return (
      <View
        key={quest.id}
        style={[styles.questCard, { backgroundColor: colors.card.background }]}
      >
        {/* Header with icon, name, and reward */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.iconContainer}>
              <MaterialIcons
                name={quest.icon as any}
                size={32}
                color="#77e244"
              />
            </View>
            <View style={styles.questInfo}>
              <Text style={[styles.questName, { color: colors.text }]}>
                {quest.name}
              </Text>
              <Text
                style={[styles.taskCounter, { color: colors.textSecondary }]}
              >
                {Math.round(quest.progress * quest.totalTasks)}/
                {quest.totalTasks} tasks
              </Text>
            </View>
          </View>
          <View style={styles.rewardContainer}>
            <Text style={[styles.rewardAmount, { color: "#77e244" }]}>
              {quest.reward}
            </Text>
            <MaterialIcons name="diamond" size={20} color="#77e244" />
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressWrapper}>
          <View
            style={[styles.progressBackground, { backgroundColor: "#444444" }]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${quest.progress * 100}%`,
                  backgroundColor: "#77e244",
                },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            {Math.round(quest.progress * 100)}%
          </Text>
        </View>

        {/* Tasks List */}
        <View style={styles.tasksContainer}>
          {quest.tasks.map((task) => (
            <QuestTask
              key={task.id}
              title={task.title}
              description={task.description}
              status={task.status}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.carousel}
      contentContainerStyle={styles.carouselContent}
    >
      {quests.map((quest) => renderQuestCard(quest))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  carousel: {
    flex: 1,
  },
  carouselContent: {
    paddingHorizontal: 4,
    gap: 12,
  },
  questCard: {
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 8,
    minWidth: 340,
    maxWidth: 380,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#1a1a1f",
    justifyContent: "center",
    alignItems: "center",
  },
  questInfo: {
    flex: 1,
  },
  questName: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  taskCounter: {
    fontSize: 12,
  },
  rewardContainer: {
    alignItems: "center",
    gap: 4,
  },
  rewardAmount: {
    fontSize: 14,
    fontWeight: "700",
  },
  progressWrapper: {
    marginBottom: 14,
    gap: 6,
  },
  progressBackground: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 11,
    fontWeight: "600",
    alignSelf: "flex-end",
  },
  tasksContainer: {
    gap: 4,
  },
});
