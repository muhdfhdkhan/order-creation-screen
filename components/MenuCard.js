import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Reusable card for one menu item.
// name, price and details come from the screen; onPress is passed down too.
export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${name}, Rs. ${price}. Tap to add to order.`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>

      {/* If the screen does not pass details, show the fallback text. */}
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>

      <Text style={styles.addHint}>Tap to add to order</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE3EC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10
  },
  cardPressed: {
    backgroundColor: '#F1F8F3',
    borderColor: '#16834A'
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  name: {
    flex: 1,
    color: '#172033',
    fontSize: 16,
    fontWeight: '700'
  },
  price: {
    color: '#16834A',
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 12
  },
  details: {
    color: '#647084',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7
  },
  addHint: {
    color: '#16834A',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8
  }
});
