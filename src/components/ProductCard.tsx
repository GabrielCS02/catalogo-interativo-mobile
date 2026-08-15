import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Product } from '../types/product';
import { getProductTranslation } from '../utils/productTranslations';

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  const translation = getProductTranslation(
    product.title,
    product.description
  );

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {translation.title}
        </Text>

        <Text style={styles.description} numberOfLines={3}>
          {translation.description}
        </Text>

        <Text style={styles.price}>
          R$ {product.price.toFixed(2).replace('.', ',')}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '49%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 8,
    overflow: 'hidden',
    minHeight: 270,
  },

  cardPressed: {
    opacity: 0.75,
  },

  image: {
    width: '100%',
    height: 140,
    backgroundColor: '#ffffff',
  },

  content: {
    flex: 1,
    padding: 10,
  },

  title: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 5,
  },

  description: {
    fontSize: 10,
    lineHeight: 14,
    color: '#666666',
    marginBottom: 8,
  },

  price: {
    marginTop: 'auto',
    fontSize: 13,
    fontWeight: '700',
    color: '#111111',
  },
});