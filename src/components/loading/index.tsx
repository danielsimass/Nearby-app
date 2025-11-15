import { colors } from "@/styles/theme";
import { ActivityIndicator } from "react-native";
import { s } from "./styles";

export default function Loading() {
  return (
    <ActivityIndicator
      size="large"
      color={colors.green.base}
      style={s.container}
    />
  );
}
