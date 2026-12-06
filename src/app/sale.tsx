import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type SaleMode = 'cash' | 'credit' | 'mixed';
type CatalogProduct = {
  id: string;
  name: string;
  code: string;
  unit: string;
  price: number;
};
type InvoiceItem = {
  productId: string;
  quantity: number;
};

const catalog: CatalogProduct[] = [
  { id: 'flour', name: 'آرد گندم', code: 'PR-001', unit: 'بوری', price: 1300 },
  { id: 'oil', name: 'روغن مایع', code: 'PR-014', unit: 'لیتر', price: 220 },
  { id: 'tea', name: 'چای سبز', code: 'PR-023', unit: 'بسته', price: 450 },
  { id: 'rice', name: 'برنج باسمتی', code: 'PR-008', unit: 'کیلو', price: 180 },
];

const initialItems: InvoiceItem[] = [
  { productId: 'flour', quantity: 2 },
  { productId: 'oil', quantity: 1 },
];

const numberFormatter = new Intl.NumberFormat('fa-IR');

function formatAmount(amount: number) {
  return numberFormatter.format(amount);
}

function SectionHeading({
  title,
  link,
  onLinkPress,
}: {
  title: string;
  link: string;
  onLinkPress: () => void;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Pressable onPress={onLinkPress} accessibilityRole="button">
        <Text style={styles.sectionLink}>{link}</Text>
      </Pressable>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function CurrencyAmount({ amount, large = false }: { amount: number; large?: boolean }) {
  return (
    <View style={styles.currencyAmount}>
      <Text style={[styles.amountValue, large && styles.largeAmount]}>
        {formatAmount(amount)}
      </Text>
      <Text style={[styles.amountUnit, large && styles.largeAmountUnit]} numberOfLines={1}>
        اف
      </Text>
    </View>
  );
}

export default function SaleScreen() {
  const [saleMode, setSaleMode] = useState<SaleMode>('cash');
  const [customer, setCustomer] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [showCatalog, setShowCatalog] = useState(false);
  const [showDiscountInput, setShowDiscountInput] = useState(false);
  const [discountInput, setDiscountInput] = useState('');
  const [amountReceived, setAmountReceived] = useState('');
  const [invoiceItems, setInvoiceItems] = useState(initialItems);

  const productMatches = catalog.filter((product) =>
    `${product.name} ${product.code}`
      .toLocaleLowerCase()
      .includes(productQuery.trim().toLocaleLowerCase()),
  );
  const subtotal = useMemo(
    () =>
      invoiceItems.reduce((sum, item) => {
        const product = catalog.find((entry) => entry.id === item.productId);
        return sum + (product?.price ?? 0) * item.quantity;
      }, 0),
    [invoiceItems],
  );
  const discount = Math.min(Math.max(Number(discountInput) || 0, 0), subtotal);
  const total = subtotal - discount;
  const showProductMatches = showCatalog || productQuery.trim().length > 0;

  function addProduct(product: CatalogProduct) {
    setInvoiceItems((currentItems) => {
      const currentItem = currentItems.find((item) => item.productId === product.id);
      if (currentItem) {
        return currentItems.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...currentItems, { productId: product.id, quantity: 1 }];
    });
    setProductQuery('');
    setShowCatalog(false);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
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
            <Text style={styles.pageTitle}>فروش جدید</Text>
            <Text style={styles.pageSubtitle}>فاکتور شماره خودکار #۱۰۴۳</Text>
          </View>
          <Text style={styles.saveLink}>+ ذخیره</Text>
        </View>

        <View style={styles.modeSelector}>
          {([
            ['cash', 'فروش نقدی'],
            ['credit', 'فروش قرضی'],
            ['mixed', 'ترکیبی'],
          ] as [SaleMode, string][]).map(([mode, label]) => {
            const selected = saleMode === mode;
            return (
              <Pressable
                key={mode}
                onPress={() => setSaleMode(mode)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[styles.modeButton, selected && styles.selectedModeButton]}>
                <Text style={[styles.modeText, selected && styles.selectedModeText]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.fieldLabel}>جستجوی جنس</Text>
          <View style={styles.productSearch}>
            <TextInput
              value={productQuery}
              onChangeText={setProductQuery}
              placeholder="نام یا کد جنس را وارد کنید..."
              placeholderTextColor="#9aa7a3"
              style={styles.productSearchInput}
              textAlign="right"
              returnKeyType="search"
              accessibilityLabel="جستجوی جنس برای فاکتور"
            />
            <Text style={styles.searchIcon}>⌕</Text>
          </View>

          {showProductMatches && (
            <View style={styles.matchList}>
              {productMatches.length > 0 ? (
                productMatches.map((product) => (
                  <Pressable
                    key={product.id}
                    onPress={() => addProduct(product)}
                    style={styles.matchRow}>
                    <CurrencyAmount amount={product.price} />
                    <Text style={styles.matchName}>{product.name}</Text>
                  </Pressable>
                ))
              ) : (
                <Text style={styles.emptyMatches}>جنسی با این نام پیدا نشد.</Text>
              )}
            </View>
          )}

          <View style={styles.metadataRow}>
            <View style={styles.metadataField}>
              <Text style={styles.fieldLabel}>مشتری (برای قرض الزامی)</Text>
              <TextInput
                value={customer}
                onChangeText={setCustomer}
                placeholder="انتخاب یا افزودن مشتری"
                placeholderTextColor="#9aa7a3"
                style={styles.metadataInput}
                textAlign="right"
                accessibilityLabel="مشتری فاکتور"
              />
            </View>
            <View style={styles.metadataField}>
              <Text style={styles.fieldLabel}>تاریخ و ساعت</Text>
              <View style={styles.dateValue}>
                <Text style={styles.dateText}>امروز، ۱۰:۴۳</Text>
                <Text style={styles.dateIcon}>◷</Text>
              </View>
            </View>
          </View>
        </View>

        <SectionHeading
          title="اقلام فاکتور"
          link="+ افزودن جنس"
          onLinkPress={() => setShowCatalog((visible) => !visible)}
        />
        <View style={styles.invoiceCard}>
          {invoiceItems.map((item, index) => {
            const product = catalog.find((entry) => entry.id === item.productId);
            if (!product) {
              return null;
            }
            return (
              <View
                key={item.productId}
                style={[styles.invoiceItem, index < invoiceItems.length - 1 && styles.itemDivider]}>
                <CurrencyAmount amount={product.price * item.quantity} />
                <View style={styles.invoiceItemCopy}>
                  <Text style={styles.invoiceItemTitle}>
                    {product.name} · {formatAmount(item.quantity)} {product.unit}
                  </Text>
                  <Text style={styles.invoiceItemDetail}>
                    نرخ فروش هر ۱ {product.unit}: {formatAmount(product.price)} اف
                  </Text>
                </View>
              </View>
            );
          })}

          <Pressable
            onPress={() => setShowDiscountInput((visible) => !visible)}
            style={styles.discountLink}
            accessibilityRole="button"
            accessibilityState={{ expanded: showDiscountInput }}>
            <Text style={styles.addItemText}>
              {showDiscountInput ? '− بستن تخفیف' : 'اعمال تخفیف −'}
            </Text>
          </Pressable>

          <View style={styles.totalsCard}>
            <View style={styles.totalRow}>
              <CurrencyAmount amount={subtotal} />
              <Text style={styles.totalLabel}>جمع اقلام</Text>
            </View>
            <View style={styles.totalRow}>
              <View style={styles.discountInputWrap}>
                {showDiscountInput ? (
                  <>
                    <Text style={styles.amountUnit}>اف</Text>
                    <TextInput
                      value={discountInput}
                      onChangeText={setDiscountInput}
                      placeholder="۰"
                      placeholderTextColor="#899692"
                      keyboardType="numeric"
                      style={styles.discountInput}
                      accessibilityLabel="مقدار تخفیف"
                    />
                  </>
                ) : (
                  <CurrencyAmount amount={discount} />
                )}
              </View>
              <Text style={styles.totalLabel}>تخفیف</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotalRow]}>
              <CurrencyAmount amount={total} large />
              <Text style={styles.grandTotalLabel}>مجموع فاکتور</Text>
            </View>
          </View>

          <Text style={[styles.fieldLabel, styles.receivedLabel]}>مبلغ دریافتی</Text>
          <TextInput
            value={amountReceived || formatAmount(total)}
            onChangeText={setAmountReceived}
            keyboardType="numeric"
            style={styles.receivedInput}
            textAlign="right"
            accessibilityLabel="مبلغ دریافتی"
          />
          <Pressable
            style={styles.submitButton}
            accessibilityRole="button">
            <Text style={styles.submitButtonText}>ثبت فروش و نمایش فاکتور</Text>
          </Pressable>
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
  saveLink: {
    color: '#16816e',
    fontSize: 10,
    fontWeight: '600',
  },
  modeSelector: {
    minHeight: 41,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    padding: 4,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  modeButton: {
    flex: 1,
    minHeight: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },
  selectedModeButton: {
    backgroundColor: '#e5f3ef',
  },
  modeText: {
    color: '#7e8d88',
    fontSize: 9,
    textAlign: 'center',
  },
  selectedModeText: {
    color: '#16816e',
    fontWeight: '800',
  },
  detailsCard: {
    gap: 8,
    padding: 12,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  fieldLabel: {
    color: '#273b36',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'right',
  },
  productSearch: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  productSearchInput: {
    flex: 1,
    minHeight: 37,
    padding: 0,
    color: '#203530',
    fontSize: 10,
    writingDirection: 'rtl',
  },
  searchIcon: {
    color: '#81908c',
    fontSize: 16,
  },
  matchList: {
    borderWidth: 1,
    borderColor: '#edf1ef',
    borderRadius: 12,
    overflow: 'hidden',
  },
  matchRow: {
    minHeight: 40,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  matchName: {
    color: '#203530',
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'right',
  },
  emptyMatches: {
    padding: 10,
    color: '#81908c',
    fontSize: 10,
    textAlign: 'right',
  },
  metadataRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 2,
  },
  metadataField: {
    flex: 1,
    gap: 6,
  },
  metadataInput: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5ece8',
    color: '#203530',
    fontSize: 9,
    writingDirection: 'rtl',
  },
  dateValue: {
    minHeight: 36,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  dateText: {
    color: '#87948f',
    fontSize: 9,
  },
  dateIcon: {
    color: '#87948f',
    fontSize: 14,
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
  invoiceCard: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 12,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  invoiceItem: {
    minHeight: 58,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  itemDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  invoiceItemCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  invoiceItemTitle: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'right',
  },
  invoiceItemDetail: {
    color: '#899692',
    fontSize: 8,
    textAlign: 'right',
  },
  currencyAmount: {
    flexDirection: 'row-reverse',
    alignItems: 'baseline',
    gap: 4,
    flexShrink: 0,
  },
  amountValue: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '700',
  },
  amountUnit: {
    color: '#899692',
    fontSize: 9,
    fontWeight: '700',
    writingDirection: 'rtl',
    flexShrink: 0,
  },
  largeAmount: {
    color: '#203530',
    fontSize: 14,
    fontWeight: '900',
  },
  largeAmountUnit: {
    color: '#203530',
    fontSize: 10,
  },
  discountLink: {
    minHeight: 34,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  addItemText: {
    color: '#16816e',
    fontSize: 9,
    fontWeight: '600',
  },
  totalsCard: {
    gap: 10,
    padding: 11,
    borderRadius: 14,
    backgroundColor: '#f5f8f6',
  },
  totalRow: {
    minHeight: 20,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'right',
  },
  discountInputWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
  },
  discountInput: {
    minWidth: 38,
    padding: 0,
    color: '#81908c',
    fontSize: 9,
    textAlign: 'left',
  },
  grandTotalRow: {
    minHeight: 27,
    paddingTop: 7,
    borderTopWidth: 1,
    borderTopColor: '#e2eae6',
  },
  grandTotalLabel: {
    color: '#203530',
    fontSize: 10,
    fontWeight: '800',
  },
  receivedInput: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e5ece8',
    color: '#81908c',
    fontSize: 11,
    writingDirection: 'rtl',
  },
  receivedLabel: {
    marginTop: 4,
  },
  submitButton: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: '#16816e',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
  },
});
