import { NativeTabs } from "expo-router/unstable-native-tabs";

import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { Colors } from "@/constants/theme";

export default function AppTabs() {
  const colors = Colors.dark;

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundSelected}
      iconColor={{ default: "#ffffff", selected: colors.textSelected }}
      labelStyle={{
        default: { color: "#ffffff" },
        selected: { color: colors.textSelected },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          selectedColor={colors.textSelected}
          src={
            <NativeTabs.Trigger.VectorIcon
              family={MaterialIcons}
              name="diamond"
            />
          }
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="games">
        <NativeTabs.Trigger.Label>My games</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          selectedColor={colors.textSelected}
          src={
            <NativeTabs.Trigger.VectorIcon
              family={MaterialIcons}
              name="sports-esports"
            />
          }
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          selectedColor={colors.textSelected}
          src={
            <NativeTabs.Trigger.VectorIcon
              family={MaterialIcons}
              name="person"
            />
          }
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
