import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { api } from '../services/api';
import { RootStackParamList } from '../types/navigation';
import { getProductTranslation } from '../utils/productTranslations';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ProductDetails'
>;

type ProductDetails = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
};

export function ProductDetailsScreen({
  route,
  navigation,
}: Props) {
  const { productId } = route.params;

  const [product, setProduct] =
    useState<ProductDetails | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadProduct() {
    try {
      setLoading(true);
      setError('');

      const response = await api.get<ProductDetails>(
        `/products/${productId}`
      );

      setProduct(response.data);
    } catch {
      setError(
        'Não foi possível carregar os detalhes do produto.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProduct();
  }, [productId]);

  if (loading) {
    return (
      <View style={styles.feedbackContainer}>
        <ActivityIndicator
          size="large"
          color="#2f6bea"
        />

        <Text style={styles.feedbackText}>
          Carregando produto...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.feedbackContainer}>
        <Text style={styles.errorText}>
          {error}
        </Text>

        <Pressable
          style={styles.retryButton}
          onPress={loadProduct}
        >
          <Text style={styles.retryButtonText}>
            Tentar novamente
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.secondaryButtonText}>
            Voltar
          </Text>
        </Pressable>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.feedbackContainer}>
        <Text style={styles.feedbackText}>
          Produto não encontrado.
        </Text>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.secondaryButtonText}>
            Voltar
          </Text>
        </Pressable>
      </View>
    );
  }

  const translation = getProductTranslation(
    product.title,
    product.description
  );

  const discountedPrice =
    product.price *
    (1 - product.discountPercentage / 100);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.pageContent}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={12}
        >
          <Text style={styles.backButtonText}>
            ←
          </Text>
        </Pressable>

        <View style={styles.productContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: product.thumbnail }}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          <View style={styles.information}>
            <Text style={styles.title}>
              {translation.title}
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.discountedPrice}>
                R${' '}
                {discountedPrice
                  .toFixed(2)
                  .replace('.', ',')}
              </Text>

              <Text style={styles.originalPrice}>
                R${' '}
                {product.price
                  .toFixed(2)
                  .replace('.', ',')}
              </Text>
            </View>

            <Text style={styles.discountText}>
              {product.discountPercentage.toFixed(1)}% de desconto
            </Text>

            <Text style={styles.description}>
              {translation.description}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },

  scrollContent: {
    flexGrow: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },

  pageContent: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backButtonText: {
    fontSize: 28,
    lineHeight: 30,
    color: '#111111',
  },

  productContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  imageContainer: {
    width: '100%',
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },

  image: {
    width: '85%',
    height: '85%',
  },

  information: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },

  title: {
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 10,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  discountedPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#e53935',
  },

  originalPrice: {
    fontSize: 14,
    color: '#777777',
    textDecorationLine: 'line-through',
  },

  discountText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e53935',
    marginTop: 4,
    marginBottom: 18,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#555555',
  },

  feedbackContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#ffffff',
  },

  feedbackText: {
    marginTop: 12,
    fontSize: 15,
    color: '#4b5563',
    textAlign: 'center',
  },

  errorText: {
    fontSize: 15,
    color: '#dc2626',
    textAlign: 'center',
    marginBottom: 18,
  },

  retryButton: {
    backgroundColor: '#2f6bea',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 6,
  },

  retryButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  secondaryButton: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  secondaryButtonText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '500',
  },
});