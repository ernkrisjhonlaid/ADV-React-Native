import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import HomeModal from "../components/HomeModal";

const Home = () => {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ padding: 20, alignItems: "center" }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginVertical: 15 }}>
          Burger ka Sakin
        </Text>

        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" }}
          style={{ width: 120, height: 120, marginBottom: 20 }}
        />

        <Button
          title="Go to Orders"
          onPress={() => router.push("/orders")}
        />

        <View style={{ marginTop: 20 }}>
          <Button
            title="Show Modal"
            onPress={() => setModalVisible(true)}
          />
        </View>

        <HomeModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />
      </View>
    </ScrollView>
  );
};

export default Home;