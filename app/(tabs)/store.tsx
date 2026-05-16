// Forced re-bundle
import React, { useState, useEffect, useMemo } from 'react';
import { 
  StyleSheet, 
  ScrollView, 
  View, 
  TouchableOpacity, 
  TextInput, 
  Alert, 
  ActivityIndicator, 
  Modal,
  Dimensions,
  Platform,
  Linking,
  FlatList
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { API_URL } from '@/constants/config';
import { optimizeImageUrl, BLUR_HASH } from '@/constants/utils';
import Animated, { FadeIn, FadeInDown, SlideInBottom } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function AntimaStoreScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  // Modal State
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    setLoading(true);
    setError(false);
    fetch(`${API_URL}/products`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  };

  const categories = ['All', 'Flowers', 'Funeral Vans', 'Freezer Box', 'Photo Frames', 'Ritual Items', 'Priests', 'Seating & Tent'];

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      (p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    );
  }, [products, selectedCategory, search]);

  const handleBookNow = (product: any) => {
    Alert.alert(
      "Confirm Booking",
      `Would you like to book ${product.title} for ${product.price}? Our agent will call you immediately for coordination.`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Confirm Booking", 
          onPress: () => {
            setLoading(true);
            fetch(`${API_URL}/book`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId: product.id, userPhone: '+91-9999999999', address: 'Current Location' })
            })
            .then(res => res.json())
            .then(data => {
              setLoading(false);
              if (data.success) {
                Alert.alert("Booking Confirmed", "A verified service partner has been assigned. You will receive a call within 5 minutes.");
                setShowDetail(false);
              } else {
                Alert.alert("Error", data.message || "Failed to book");
              }
            })
            .catch(() => {
              setLoading(false);
              Alert.alert("Error", "Network error. Please try again.");
            });
          } 
        }
      ]
    );
  };

  const openWhatsApp = () => {
    const msg = "Hello Antima Support, I need assistance with funeral arrangements.";
    const url = `whatsapp://send?text=${encodeURIComponent(msg)}&phone=+919999999999`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) Linking.openURL(url);
      else Alert.alert("WhatsApp Not Found", "Please install WhatsApp or call us at +91 99999 99999");
    });
  };

  const ProductCard = React.memo(({ product, index, onDetails, onBook }: any) => (
    <Animated.View 
      entering={FadeInDown.delay(100 * index).duration(500)}
      style={[styles.card, { backgroundColor: '#FFF' }]}
    >
      <Image 
        source={{ uri: optimizeImageUrl(product.imageUrl, 400) }} 
        style={styles.cardImage} 
        placeholder={BLUR_HASH}
        contentFit="cover"
        transition={500}
      />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View>
            <ThemedText style={styles.cardTitle}>{product.title}</ThemedText>
            <ThemedText style={styles.cardCategory}>{product.category}</ThemedText>
          </View>
          <ThemedText style={[styles.cardPrice, { color: theme.primary }]}>{product.price}</ThemedText>
        </View>
        
        <ThemedText style={styles.cardDescription} numberOfLines={2}>
          {product.description}
        </ThemedText>
        
        <View style={styles.cardFooter}>
          <View style={styles.ratingBox}>
            <IconSymbol name="star.fill" size={14} color="#FFD700" />
            <ThemedText style={styles.ratingText}>4.8</ThemedText>
          </View>
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.viewDetailsBtn, { borderColor: theme.neutral300 }]}
              onPress={() => onDetails(product)}
            >
              <ThemedText style={styles.viewDetailsText}>Details</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.bookNowBtn, { backgroundColor: theme.primary }]}
              onPress={() => onBook(product)}
            >
              <ThemedText style={styles.bookNowText}>Book</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  ));

  if (loading && products.length === 0) {
    return (
      <ThemedView style={[styles.container, styles.centerContainer]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <ThemedText style={{ marginTop: 20 }}>Loading marketplace...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ThemedView style={styles.header}>
        <View style={styles.titleRow}>
          <View>
            <ThemedText style={styles.brandTitle}>Antima Store</ThemedText>
            <ThemedText style={styles.headerSubtitle}>Verified Funeral Services & Rituals</ThemedText>
          </View>
          <TouchableOpacity style={styles.profileIcon}>
            <IconSymbol name="person.fill" size={20} color={theme.primary} />
          </TouchableOpacity>
        </View>

        <View style={[styles.searchBar, { backgroundColor: colorScheme === 'dark' ? '#1A202C' : '#F7FAFC' }]}>
          <IconSymbol name="magnifyingglass" size={20} color={theme.neutral400} />
          <TextInput
            placeholder="Search for flowers, vans, priests..."
            placeholderTextColor={theme.neutral400}
            style={[styles.searchInput, { color: theme.text }]}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </ThemedView>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.categoryList}
      >
        {categories.map(cat => (
          <TouchableOpacity 
            key={cat}
            style={[
              styles.categoryChip, 
              selectedCategory === cat && { backgroundColor: theme.primary, borderColor: theme.primary }
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <ThemedText style={[
              styles.categoryText,
              selectedCategory === cat && { color: '#FFF' }
            ]}>
              {cat}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={[styles.emergencyBanner, { backgroundColor: theme.primary + '15' }]}
        onPress={() => Linking.openURL('tel:+919999999999')}
      >
        <View style={styles.emergencyIcon}>
          <IconSymbol name="phone.fill" size={20} color={theme.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText style={[styles.emergencyTitle, { color: theme.primary }]}>Need Immediate Help?</ThemedText>
          <ThemedText style={styles.emergencySubtitle}>24/7 Professional Coordination</ThemedText>
        </View>
        <View style={[styles.callBtn, { backgroundColor: theme.primary }]}>
          <ThemedText style={styles.callBtnText}>CALL NOW</ThemedText>
        </View>
      </TouchableOpacity>

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item, index }) => (
          <ProductCard 
            product={item} 
            index={index}
            onDetails={(p: any) => {
              setSelectedProduct(p);
              setShowDetail(true);
            }}
            onBook={handleBookNow}
          />
        )}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <IconSymbol name="questionmark.circle" size={48} color={theme.neutral300} />
            <ThemedText style={{ marginTop: 16, opacity: 0.5 }}>No products found</ThemedText>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <Modal
        visible={showDetail}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDetail(false)}
      >
        <View style={styles.modalOverlay}>
          <ThemedView style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.closeModal}
              onPress={() => setShowDetail(false)}
            >
              <IconSymbol name="xmark" size={20} color={theme.text} />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
              {selectedProduct && (
                <>
                  <Image 
                    source={{ uri: optimizeImageUrl(selectedProduct.imageUrl, 800) }} 
                    style={styles.modalImage}
                    contentFit="cover"
                  />
                  <View style={styles.modalBody}>
                    <View style={styles.modalHeader}>
                      <View style={{ flex: 1, paddingRight: 10 }}>
                        <ThemedText style={styles.modalTitle}>{selectedProduct.title}</ThemedText>
                        <ThemedText style={[styles.cardCategory, { fontSize: 14, marginTop: 4 }]}>
                          {selectedProduct.category}
                        </ThemedText>
                      </View>
                      <ThemedText style={[styles.modalPrice, { color: theme.primary }]}>
                        {selectedProduct.price}
                      </ThemedText>
                    </View>

                    <View style={styles.vendorRow}>
                      <View style={[styles.verifiedBadge, { backgroundColor: theme.primary + '20' }]}>
                        <IconSymbol name="checkmark.seal.fill" size={12} color={theme.primary} />
                        <ThemedText style={[styles.verifiedText, { color: theme.primary }]}>VERIFIED PARTNER</ThemedText>
                      </View>
                      <ThemedText style={styles.vendorName}>Antima Care Team</ThemedText>
                    </View>

                    <View style={styles.divider} />

                    <ThemedText style={styles.sectionTitle}>Description</ThemedText>
                    <ThemedText style={styles.modalDescription}>
                      {selectedProduct.description}
                    </ThemedText>

                    <View style={styles.infoGrid}>
                      <View style={styles.infoItem}>
                        <IconSymbol name="clock" size={20} color={theme.neutral400} />
                        <ThemedText style={styles.infoLabel}>Response Time</ThemedText>
                        <ThemedText style={styles.infoValue}>~30 Mins</ThemedText>
                      </View>
                      <View style={styles.infoItem}>
                        <IconSymbol name="shippingbox" size={20} color={theme.neutral400} />
                        <ThemedText style={styles.infoLabel}>Availability</ThemedText>
                        <ThemedText style={styles.infoValue}>24 / 7</ThemedText>
                      </View>
                    </View>

                    <View style={{ height: 40 }} />
                    
                    <TouchableOpacity 
                      style={[styles.mainBookBtn, { backgroundColor: theme.primary }]}
                      onPress={() => handleBookNow(selectedProduct)}
                    >
                      <ThemedText style={styles.mainBookBtnText}>Confirm Booking</ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={styles.contactVendorBtn}
                      onPress={openWhatsApp}
                    >
                      <ThemedText style={{ color: theme.primary, fontWeight: 'bold' }}>Contact Support via WhatsApp</ThemedText>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </ScrollView>
          </ThemedView>
        </View>
      </Modal>

      <TouchableOpacity 
        style={styles.whatsappFab}
        onPress={openWhatsApp}
      >
        <IconSymbol name="phone.fill" size={24} color="#FFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 4,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F4F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 50,
    marginTop: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  emergencyBanner: {
    flexDirection: 'row',
    margin: 20,
    marginTop: 0,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  emergencyIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emergencySubtitle: {
    fontSize: 12,
    opacity: 0.7,
  },
  callBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  callBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contentScroll: {
    padding: 20,
    paddingTop: 0,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  card: {
    width: (width - 50) / 2,
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardContent: {
    padding: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  cardCategory: {
    fontSize: 10,
    opacity: 0.5,
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  cardDescription: {
    fontSize: 11,
    opacity: 0.6,
    marginVertical: 6,
    lineHeight: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  viewDetailsBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  viewDetailsText: {
    fontSize: 10,
  },
  bookNowBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  bookNowText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  whatsappFab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    height: '85%',
    paddingTop: 20,
  },
  closeModal: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F4F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: 300,
  },
  modalBody: {
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  modalPrice: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
    gap: 4,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  vendorName: {
    fontSize: 14,
    opacity: 0.6,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 15,
    opacity: 0.7,
    lineHeight: 24,
  },
  infoGrid: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  infoItem: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F7FAFC',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    opacity: 0.5,
    marginTop: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  mainBookBtn: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  mainBookBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactVendorBtn: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
});
