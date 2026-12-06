import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ProductStatus = 'low' | 'expiring' | 'normal';
type ProductFilter = 'all' | 'low' | 'expiring' | 'inactive';

const products: {
  name: string;
  code: string;
  category: string;
  unit: string;
  quantity: string;
  progress: number;
  status: ProductStatus;
  icon: string;
}[] = [
  {
    name: 'آرد گندم',
    code: 'PR-001',
    category: 'خوراکی',
    unit: 'قلم',
    quantity: '۳',
    progress: 18,
    status: 'low',
    icon: '🌾',
  },
  {
    name: 'روغن مایع',
    code: 'PR-014',
    category: 'خوراکی',
    unit: 'لیتر',
    quantity: '۶',
    progress: 25,
    status: 'low',
    icon: '🧴',
  },
  {
    name: 'چای سبز',
    code: 'PR-023',
    category: 'نوشیدنی',
    unit: 'بسته',
    quantity: '۳۶',
    progress: 100,
    status: 'expiring',
    icon: '🍵',
  },
  {
    name: 'برنج باسمتی',
    code: 'PR-008',
    category: 'خوراکی',
    unit: 'کیلو',
    quantity: '۴۸',
    progress: 48,
    status: 'normal',
    icon: '🍅',
  },
];

const filters: { key: ProductFilter; label: string }[] = [
  { key: 'all', label: 'همه اجناس' },
  { key: 'low', label: 'کم‌موجود' },
  { key: 'expiring', label: 'نزدیک انقضا' },
  { key: 'inactive', label: 'غیرفعال' },
];

function SectionHeading({ title, link }: { title: string; link: string }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionLink}>{link}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  warning,
}: {
  title: string;
  value: string;
  icon: string;
  warning?: boolean;
}) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Text style={[styles.summaryIconText, warning && styles.warningText]}>{icon}</Text>
      </View>
      <View style={styles.summaryCopy}>
        <Text style={styles.summaryLabel}>{title}</Text>
        <View style={styles.summaryValueRow}>
          <Text style={styles.summaryValue}>{value}</Text>
          <Text style={styles.summaryUnit}>قلم</Text>
        </View>
      </View>
    </View>
  );
}

function ProductRow({
  name,
  code,
  category,
  unit,
  quantity,
  progress,
  status,
  icon,
  isLast,
}: (typeof products)[number] & { isLast: boolean }) {
  return (
    <View style={[styles.productEntry, !isLast && styles.productDivider]}>
      <View style={styles.productRow}>
        <View style={styles.productIcon}>
          <Text style={styles.productEmoji}>{icon}</Text>
        </View>
        <View style={styles.productCopy}>
          <Text style={styles.productName} numberOfLines={1}>
            {name} · {code}
          </Text>
          <Text style={styles.productCategory} numberOfLines={1}>
            {category} · {unit}
          </Text>
        </View>
        <View style={styles.quantityCopy}>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <Text style={styles.quantityUnit}>{unit === 'قلم' ? 'قلم' : unit}</Text>
        </View>
      </View>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` },
            status === 'low' && styles.lowProgressFill,
          ]}
        />
      </View>
    </View>
  );
}

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<ProductFilter>('all');

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      `${product.name} ${product.code} ${product.category}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === 'low' && product.status === 'low') ||
      (selectedFilter === 'expiring' && product.status === 'expiring');

    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerActions}>
            <View style={styles.headerIcon}>
              <Text style={styles.headerIconText}>▦</Text>
            </View>
            <View style={styles.headerIcon}>
              <Text style={styles.headerIconText}>♧</Text>
            </View>
          </View>
          <View style={styles.brand}>
            <View>
              <Text style={styles.brandName}>دکانبار</Text>
              <Text style={styles.brandCaption}>مدیریت ساده، حساب دقیق</Text>
            </View>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>د</Text>
            </View>
          </View>
        </View>

        <View style={styles.pageTitleRow}>
          <View style={styles.pageTitleCopy}>
            <Text style={styles.pageTitle}>اجناس</Text>
            <Text style={styles.pageSubtitle}>فهرست و مدیریت موجودی</Text>
          </View>
          <Text style={styles.addProduct}>+ جنس جدید</Text>
        </View>

        <View style={styles.searchBox}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="جستجو بر اساس نام، کد یا دسته..."
            placeholderTextColor="#9aa7a3"
            style={styles.searchInput}
            textAlign="right"
            returnKeyType="search"
            accessibilityLabel="جستجوی اجناس"
          />
          <Text style={styles.searchIcon}>⌕</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}>
          {filters.map((filter) => {
            const selected = selectedFilter === filter.key;
            return (
              <Pressable
                key={filter.key}
                onPress={() => setSelectedFilter(filter.key)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[styles.filterChip, selected && styles.selectedFilterChip]}>
                <Text style={[styles.filterText, selected && styles.selectedFilterText]}>
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.summaryRow}>
          <SummaryCard title="جنس فعال" value="۱۲۸" icon="▦" />
          <SummaryCard title="کم‌موجود" value="۳" icon="!" warning />
        </View>

        <SectionHeading title="فهرست اجناس" link="مرتب‌سازی ↑" />
        <View style={styles.productList}>
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product, index) => (
              <ProductRow
                key={product.code}
                {...product}
                isLast={index === visibleProducts.length - 1}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>جنسی پیدا نشد</Text>
              <Text style={styles.emptyCaption}>عبارت جستجو یا فیلتر را تغییر دهید.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f7f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 13,
    paddingBottom: 120,
    gap: 12,
  },
  header: {
    minHeight: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIconText: {
    color: '#177f6d',
    fontSize: 16,
    fontWeight: '700',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandName: {
    color: '#172d29',
    textAlign: 'right',
    fontSize: 15,
    fontWeight: '800',
  },
  brandCaption: {
    color: '#7c8b87',
    textAlign: 'right',
    fontSize: 9,
    marginTop: 2,
  },
  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#16816e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
  },
  pageTitleRow: {
    minHeight: 48,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageTitleCopy: {
    alignItems: 'flex-end',
    gap: 2,
  },
  pageTitle: {
    color: '#1b302c',
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'right',
  },
  pageSubtitle: {
    color: '#7c8b87',
    fontSize: 10,
    textAlign: 'right',
  },
  addProduct: {
    color: '#16816e',
    fontSize: 10,
    fontWeight: '600',
  },
  searchBox: {
    minHeight: 41,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 13,
    borderRadius: 15,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  searchInput: {
    flex: 1,
    minHeight: 39,
    padding: 0,
    color: '#203530',
    fontSize: 10,
    writingDirection: 'rtl',
  },
  searchIcon: {
    color: '#81908c',
    fontSize: 17,
  },
  filterList: {
    minWidth: '100%',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 7,
    paddingVertical: 1,
  },
  filterChip: {
    minHeight: 29,
    paddingHorizontal: 11,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedFilterChip: {
    backgroundColor: '#16816e',
    borderColor: '#16816e',
  },
  filterText: {
    color: '#71817c',
    fontSize: 9,
    textAlign: 'center',
  },
  selectedFilterText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
  },
  summaryCard: {
    width: '48.5%',
    minHeight: 82,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  summaryIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#e8f4f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconText: {
    color: '#16816e',
    fontSize: 15,
    fontWeight: '700',
  },
  warningText: {
    color: '#df8428',
  },
  summaryCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  summaryLabel: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'right',
  },
  summaryValueRow: {
    flexDirection: 'row-reverse',
    alignItems: 'baseline',
    gap: 4,
  },
  summaryValue: {
    color: '#203530',
    fontSize: 20,
    fontWeight: '900',
  },
  summaryUnit: {
    color: '#81908c',
    fontSize: 9,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#203530',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'right',
  },
  sectionLink: {
    color: '#16816e',
    fontSize: 9,
    fontWeight: '600',
  },
  productList: {
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  productEntry: {
    paddingTop: 11,
    paddingBottom: 8,
  },
  productDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  productRow: {
    minHeight: 44,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 9,
  },
  productIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#f2f0e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productEmoji: {
    fontSize: 20,
  },
  productCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  productName: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'right',
  },
  productCategory: {
    color: '#899692',
    fontSize: 8,
    textAlign: 'right',
  },
  quantityCopy: {
    width: 36,
    alignItems: 'flex-start',
    gap: 3,
  },
  quantityValue: {
    color: '#263b36',
    fontSize: 11,
    fontWeight: '800',
  },
  quantityUnit: {
    color: '#899692',
    fontSize: 8,
  },
  progressTrack: {
    height: 5,
    marginTop: 7,
    marginLeft: 38,
    marginRight: 48,
    overflow: 'hidden',
    borderRadius: 5,
    backgroundColor: '#edf1ef',
    alignItems: 'flex-end',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: '#16816e',
  },
  lowProgressFill: {
    backgroundColor: '#d27b2c',
  },
  emptyState: {
    minHeight: 130,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: '#203530',
    fontSize: 13,
    fontWeight: '700',
  },
  emptyCaption: {
    color: '#81908c',
    fontSize: 10,
  },
});
