import { Button, Modal, StyleSheet, Text, View } from "react-native";

const HomeModal = ({ visible, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Welcome to Burger ka Sakin!</Text>
          <Text style={styles.subtitle}>Your favorite burger delivery app</Text>
          <Text style={styles.description}>
          Pinaka Lami Pinaka Fresh sapay gihulat Order na.
          </Text>
          <View style={{ marginTop: 20, width: "100%" }}>
            <Button title="Close" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: 320,
    padding: 25,
    backgroundColor: "#fff",
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
    color: "#FF6347", 
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
  },
});

export default HomeModal;