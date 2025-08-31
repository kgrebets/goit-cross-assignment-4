import React, { useLayoutEffect } from "react";
import { View, StyleSheet, Text } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { dummyData as initialData } from "../../data";
import { boxesStackRoutes } from "../../navigation/route";
import { BoxesStackParamList } from "../../navigation/types";

type BoxDetailsRouteProp = RouteProp<
  BoxesStackParamList,
  typeof boxesStackRoutes.BOX_DETAILS
>;

export default function BoxDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<BoxDetailsRouteProp>();

  const { boxId } = route.params!;

  const box = initialData.find((b) => b.id === boxId);
  if (!box) throw new Error("Box not found");
  const boxTitle = box.title;

  useLayoutEffect(() => {
    if (boxTitle) {
      navigation.setOptions({ title: boxTitle });
    }
  }, [navigation, boxTitle]);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Box Details</Text>
      <Text>Box ID: {boxId}</Text>
      <Text>Box title: {box.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 12 },
});
