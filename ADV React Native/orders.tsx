import { useState } from "react";
import { Alert, FlatList, Image, Text, TextInput, TouchableOpacity, View } from "react-native";

const Orders = () => {
  const [searchText, setSearchText] = useState("");

  const burgerData = [
    {
      id: "1",
      name: "Classic Burger",
      image: "https://www.eatingwell.com/thmb/UY5N-tQKYgA91XJBwiolc_1nbJ0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/3757723-7c4020ccc47240138323b9bc5b730e8d.jpg",
    },
    {
      id: "2",
      name: "Cheese Burger",
      image: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/102cf51c-9220-4278-8b63-2b9611ad275e/Derivates/3831dbe2-352e-4409-a2e2-fc87d11cab0a.jpg",
    },
    {
      id: "3",
      name: "Bacon Burger",
      image: "https://icookfortwo.com/wp-content/uploads/2022/06/featured-peanut-butter-bacon-burger-720x405.jpg",
    },
  ];

  const filteredBurgers = burgerData.filter((burger) =>
    burger.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => Alert.alert(`You selected: ${item.name}`)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: 60, height: 60, marginRight: 15 }}
      />
      <Text style={{ fontSize: 16 }}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ padding: 15, flex: 1 }}>
      <TextInput
        placeholder="Search burger..."
        value={searchText}
        onChangeText={setSearchText}
        style={{
          borderWidth: 1,
          padding: 8,
          borderRadius: 5,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Orders Screen
      </Text>

      <FlatList
        data={filteredBurgers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default Orders;