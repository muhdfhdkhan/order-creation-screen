import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuCard from '../components/MenuCard';

const CAFE_NAME = 'Campus Bites';

// Some items have details and some do not, so the MenuCard fallback
// ("No details yet") can be seen in the list.
const initialMenu = [
  { id: '1', name: 'Chicken Burger', price: 180, details: 'Grilled chicken, lettuce and house sauce.' },
  { id: '2', name: 'Zinger Burger', price: 250, details: 'Crispy chicken fillet with spicy mayo.' },
  { id: '3', name: 'Club Sandwich', price: 220, details: 'Triple-decker with chicken and egg.' },
  { id: '4', name: 'French Fries', price: 100 },
  { id: '5', name: 'Cold Drink', price: 60 }
];

export default function HomeScreen() {
  const [menuItems, setMenuItems] = useState(initialMenu);

  function handleShowEmptyMenu() {
    setMenuItems([]);
  }

  function handleRestoreMenu() {
    setMenuItems(initialMenu);
  }

  function renderMenuItem({ item }) {
    return (
      <MenuCard
        name={item.name}
        price={item.price}
        details={item.details}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>UNIVERSITY CAFETERIA</Text>
          <Text style={styles.cafeName}>{CAFE_NAME}</Text>
          <Text style={styles.subtitle}>Fresh food at friendly prices.</Text>
        </View>

        <View style={styles.countRow}>
          <Text style={styles.count}>{menuItems.length} items on the menu</Text>
          {menuItems.length > 0 ? (
            <TouchableOpacity onPress={handleShowEmptyMenu} accessibilityRole="button">
              <Text style={styles.testLink}>Test empty list</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleRestoreMenu} accessibilityRole="button">
              <Text style={styles.testLink}>Restore menu</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          style={styles.list}
          data={menuItems}
          keyExtractor={item => item.id}
          renderItem={renderMenuItem}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No items found</Text>
              <Text style={styles.emptyText}>The menu is empty right now.</Text>
            </View>
          }
          contentContainerStyle={menuItems.length === 0 ? styles.emptyContent : styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F6FA'
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16
  },
  header: {
    marginBottom: 16
  },
  eyebrow: {
    color: '#16834A',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5
  },
  cafeName: {
    color: '#172033',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 4
  },
  subtitle: {
    color: '#687386',
    fontSize: 14,
    marginTop: 4
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  count: {
    color: '#263247',
    fontSize: 14,
    fontWeight: '700'
  },
  testLink: {
    color: '#16834A',
    fontSize: 12,
    fontWeight: '700'
  },
  list: {
    flex: 1
  },
  listContent: {
    paddingBottom: 8
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24
  },
  emptyTitle: {
    color: '#263247',
    fontSize: 17,
    fontWeight: '700'
  },
  emptyText: {
    color: '#687386',
    fontSize: 13,
    marginTop: 5
  }
});
