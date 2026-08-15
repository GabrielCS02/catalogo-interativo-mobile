import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useDispatch } from "react-redux";

import { ProductCard } from "../components/ProductCard";
import {
  getProductsByCategory,
  ProductCategory,
} from "../services/productService";
import { logout } from "../store/slices/authSlice";
import { Product } from "../types/product";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Catalog">;

type GenderTab = "male" | "female";

type CategoryOption = {
  label: string;
  value: ProductCategory;
};

const maleCategories: CategoryOption[] = [
  {
    label: "Camisas",
    value: "mens-shirts",
  },
  {
    label: "Calçados",
    value: "mens-shoes",
  },
  {
    label: "Relógios",
    value: "mens-watches",
  },
];

const femaleCategories: CategoryOption[] = [
  {
    label: "Bolsas",
    value: "womens-bags",
  },
  {
    label: "Vestidos",
    value: "womens-dresses",
  },
  {
    label: "Joias",
    value: "womens-jewellery",
  },
  {
    label: "Calçados",
    value: "womens-shoes",
  },
  {
    label: "Relógios",
    value: "womens-watches",
  },
];

export function HomeScreen({ navigation }: Props) {
  const dispatch = useDispatch();

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedGender, setSelectedGender] = useState<GenderTab>("male");

  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("mens-shirts");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentCategories =
    selectedGender === "male" ? maleCategories : femaleCategories;

  async function loadProducts(category: ProductCategory) {
    try {
      setLoading(true);
      setError("");

      const data = await getProductsByCategory(category);

      setProducts(data.products);
    } catch {
      setError("Não foi possível carregar os produtos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts(selectedCategory);
  }, [selectedCategory]);

  function handleGenderChange(gender: GenderTab) {
    setSelectedGender(gender);

    if (gender === "male") {
      setSelectedCategory("mens-shirts");
    } else {
      setSelectedCategory("womens-bags");
    }
  }

  function handleLogout() {
    dispatch(logout());
  }

  function renderContent() {
    if (loading) {
      return (
        <View style={styles.feedbackContainer}>
          <ActivityIndicator size="large" color="#2f6bea" />

          <Text style={styles.message}>Carregando produtos...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.feedbackContainer}>
          <Text style={styles.error}>{error}</Text>

          <Pressable
            style={styles.retryButton}
            onPress={() => loadProducts(selectedCategory)}
          >
            <Text style={styles.retryButtonText}>Tentar novamente</Text>
          </Pressable>
        </View>
      );
    }

    if (products.length === 0) {
      return (
        <View style={styles.feedbackContainer}>
          <Text style={styles.message}>Nenhum produto encontrado.</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate("ProductDetails", {
                productId: item.id,
              })
            }
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.pageContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Catálogo</Text>

          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Sair</Text>
          </Pressable>
        </View>

        <View style={styles.genderTabs}>
          <Pressable
            style={[
              styles.genderTab,
              selectedGender === "male" && styles.genderTabSelected,
            ]}
            onPress={() => handleGenderChange("male")}
          >
            <Text
              style={[
                styles.genderTabText,
                selectedGender === "male" && styles.genderTabTextSelected,
              ]}
            >
              Produtos Masculinos
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.genderTab,
              selectedGender === "female" && styles.genderTabSelected,
            ]}
            onPress={() => handleGenderChange("female")}
          >
            <Text
              style={[
                styles.genderTabText,
                selectedGender === "female" && styles.genderTabTextSelected,
              ]}
            >
              Produtos Femininos
            </Text>
          </Pressable>
        </View>

        <View style={styles.categories}>
          {currentCategories.map((category) => {
            const isSelected = selectedCategory === category.value;

            return (
              <Pressable
                key={category.value}
                style={[
                  styles.categoryButton,
                  isSelected && styles.categoryButtonSelected,
                ]}
                onPress={() => setSelectedCategory(category.value)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    isSelected && styles.categoryButtonTextSelected,
                  ]}
                >
                  {category.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.content}>{renderContent()}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingTop: 24,
  },

  pageContent: {
    flex: 1,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111111",
  },

  logoutButton: {
    backgroundColor: "#ef3338",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 5,
  },

  logoutButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },

  genderTabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#d9d9d9",
    marginBottom: 12,
  },

  genderTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },

  genderTabSelected: {
    borderBottomColor: "#2f6bea",
  },

  genderTabText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#666666",
  },

  genderTabTextSelected: {
    color: "#111111",
    fontWeight: "700",
  },

  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 12,
  },

  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: "#eceef1",
  },

  categoryButtonSelected: {
    backgroundColor: "#2f6bea",
  },

  categoryButtonText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#444444",
  },

  categoryButtonTextSelected: {
    color: "#ffffff",
    fontWeight: "600",
  },

  content: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 24,
    gap: 8,
  },

  columnWrapper: {
    justifyContent: "space-between",
  },

  feedbackContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    color: "#4b5563",
    textAlign: "center",
  },

  error: {
    fontSize: 15,
    color: "#dc2626",
    textAlign: "center",
    marginBottom: 16,
  },

  retryButton: {
    backgroundColor: "#2f6bea",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 6,
  },

  retryButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
