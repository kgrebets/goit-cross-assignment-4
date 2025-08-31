import React, { useMemo, useState } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import BoxList from "../../components/BoxList/BoxList";
import { Box } from "../../models/Box";
import { dummyData as initialData } from "../../data";
import { colors } from "../../constants/colors";
import SearchBar from "../../components/SearchBar/SearchBar";
import Button from "../../components/Button/Button";
import { useNavigation } from "@react-navigation/native";
import { boxesStackRoutes } from "../../navigation/route";
import { BoxesStackParamList } from "../../navigation/types";
import { StackNavigationProp } from "@react-navigation/stack";

type BoxListNavProp = StackNavigationProp<BoxesStackParamList, typeof boxesStackRoutes.BOXES_LIST>;

export default function BoxListScreen() {
  const [query, setQuery] = useState("");
  const [boxes, setBoxes] = useState<Box[]>(initialData);
  const navigation = useNavigation<BoxListNavProp>();

  const filteredBoxes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return boxes;
    return boxes.filter((b) => {
      const inTitle = b.title.toLowerCase().includes(q);
      const inItems = b.items?.some((it) => it.toLowerCase().includes(q));
      return inTitle || inItems;
    });
  }, [boxes, query]);

  const handleAdd = () => {
    const n = boxes.length + 1;
    const newBox: Box = {
      id: Date.now().toString(),
      title: `New box #${n}`,
      items: [],
    };
    setBoxes((prev) => [newBox, ...prev]);
  };

  const handleOpen = (box: Box) => {
    navigation.navigate(boxesStackRoutes.BOX_DETAILS, { boxId: box.id });
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <SearchBar value={query} onChangeText={setQuery} />
      </View>

      <BoxList data={filteredBoxes} onPressBox={handleOpen} />

      <View style={styles.addContainer}>
        <Button label="Add box" icon="add" onPress={handleAdd} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  addContainer: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
  },
});
