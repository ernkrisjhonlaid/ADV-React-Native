import { StyleSheet, Text, View } from "react-native";

const SearchBar = () => {
  return (
    <View style={styles.box}>
      <Text>Search</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
});

export default SearchBar;