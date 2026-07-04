import { ScrollView, StyleSheet, View } from "react-native";

import GameCard from "@/components/game-card";
import Quest from "@/components/quest";
import { ThemedText } from "@/components/themed-text";

const calculateProgress = (
  tasks: { status: "locked" | "done" | "in-progress" }[],
): number => {
  const doneTasks = tasks.filter((task) => task.status === "done").length;
  return doneTasks / tasks.length;
};

const mockQuestData = [
  {
    id: "1",
    name: "a very big reward !",
    icon: "star",
    reward: 9999999,
    tasks: [
      {
        id: "1",
        title: "Play 5 rounds of happy lama",
        description: "Complete 5 rounds of happy lama",
        status: "done" as const,
      },
      {
        id: "2",
        title: "Download sad piggy game",
        description: "Download and install the sad piggy game",
        status: "in-progress" as const,
      },
      {
        id: "3",
        title: "complete 5 polls",
        description: "answer 5 polls in the app",
        status: "locked" as const,
      },
    ],
    get progress() {
      return calculateProgress(this.tasks);
    },
    get totalTasks() {
      return this.tasks.length;
    },
  },
  {
    id: "2",
    name: "yet another encouraging reward !",
    icon: "favorite",
    reward: 99999,
    tasks: [
      {
        id: "4",
        title: "Download sleepy dragon game",
        description: "Download and install the sleepy dragon game",
        status: "done" as const,
      },
      {
        id: "5",
        title: "Win 10 Matches of fighter monkey",
        description: "Win 10 consecutive matches",
        status: "done" as const,
      },
      {
        id: "6",
        title: "Unlock Achievement in dizzy snake",
        description: "Unlock a new achievement",
        status: "in-progress" as const,
      },
    ],
    get progress() {
      return calculateProgress(this.tasks);
    },
    get totalTasks() {
      return this.tasks.length;
    },
  },
];

export default function GamesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="small" style={styles.sectiontitle}>
        My Quests
      </ThemedText>
      <View style={styles.questWrapper}>
        <Quest quests={mockQuestData} />
      </View>

      <View style={{ height: 20 }} />
      <ThemedText type="small" style={styles.sectiontitle}>
        My Games
      </ThemedText>
      <View style={styles.cardWrapper}>
        <GameCard
          gamename="happy Lama"
          totalRewards={1200}
          finishedLevels={5}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectiontitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  container: {
    marginLeft: 20,
    marginTop: 20,
    paddingBottom: 20,
  },
  cardWrapper: {
    marginTop: 10,
  },
  questWrapper: {
    height: 450,
    marginTop: 10,
    marginRight: 20,
  },
});
