import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
  SafeAreaView,
} from "react-native";

const contactsData = require("./contacts.json"); // OR paste the JSON inline

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contactsData.filter((contact) =>
    [contact.name, contact.email, contact.address]
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const handleCall = (phone) => {
    Linking.openURL(`tel:${phone.replace(/\s+/g, "")}`);
  };

  const renderContact = ({ item }) => (
    <View style={styles.contactCard}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.address}>{item.address}</Text>

        <TouchableOpacity onPress={() => handleCall(item.phone)}>
          <Text style={styles.phone}>{item.phone}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>📇 Contact Directory</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by name, email, or city..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContact}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No contacts found.</Text>
        }
      />
    </SafeAreaView>
  );
}

// 🧠 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    paddingHorizontal: 15,
    paddingTop: 40,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 20,
    textAlign: "center",
  },
  searchInput: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
  },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  email: {
    fontSize: 14,
    color: "#555",
    marginVertical: 2,
  },
  address: {
    fontSize: 13,
    color: "#777",
  },
  phone: {
    fontSize: 15,
    color: "#1E90FF",
    marginTop: 5,
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    fontSize: 16,
    marginTop: 40,
  },
});
