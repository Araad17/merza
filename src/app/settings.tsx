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

type SettingsMenu = 'language' | 'currency' | null;

const languages = ['فارسی', 'English'];
const currencies = ['؋ AFN', '$ USD'];

function DownChevron() {
  return <View style={styles.chevron} />;
}

function SettingCopy({ title, description }: { title: string; description: string }) {
  return (
    <View style={styles.settingCopy}>
      <Text style={styles.settingTitle}>{title}</Text>
      <Text style={styles.settingDescription}>{description}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const [language, setLanguage] = useState(languages[0]);
  const [currency, setCurrency] = useState(currencies[0]);
  const [openMenu, setOpenMenu] = useState<SettingsMenu>(null);
  const [lowStockAlert, setLowStockAlert] = useState(false);
  const [shopName, setShopName] = useState('دکان مرکزی');
  const [shopAddress, setShopAddress] = useState('');
  const [shopPhone, setShopPhone] = useState('');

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
            <Text style={styles.pageTitle}>تنظیمات</Text>
            <Text style={styles.pageSubtitle}>زبان، ارز و معلومات دکان</Text>
          </View>
          <Text style={styles.saveLink}>+ ذخیره</Text>
        </View>

        <Text style={styles.sectionTitle}>زبان و نمایش</Text>
        <View style={styles.settingsCard}>
          <View style={[styles.settingRow, styles.settingDivider]}>
            <SettingCopy title="زبان برنامه" description="فارسی / English" />
            <View style={styles.settingControl}>
              <Pressable
                onPress={() =>
                  setOpenMenu((current) => current === 'language' ? null : 'language')
                }
                style={styles.languageSelect}
                accessibilityRole="button"
                accessibilityState={{ expanded: openMenu === 'language' }}>
                <DownChevron />
                <Text style={styles.controlValue}>{language}</Text>
              </Pressable>
            </View>
          </View>
          {openMenu === 'language' && (
            <View style={styles.menuOptions}>
              {languages.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    setLanguage(option);
                    setOpenMenu(null);
                  }}
                  style={styles.menuOption}>
                  <Text style={styles.menuOptionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={[styles.settingRow, styles.settingDivider]}>
            <SettingCopy title="جهت صفحه" description="تغییر خودکار با زبان" />
            <View style={styles.settingControl}>
              <View style={styles.directionBadge}>
                <Text style={styles.directionText}>RTL</Text>
              </View>
            </View>
          </View>

          <View style={[styles.settingRow, styles.settingDivider]}>
            <SettingCopy title="ارز اصلی" description="ارز پایه گزارش‌ها" />
            <View style={styles.settingControl}>
              <Pressable
                onPress={() =>
                  setOpenMenu((current) => current === 'currency' ? null : 'currency')
                }
                style={styles.currencySelect}
                accessibilityRole="button"
                accessibilityState={{ expanded: openMenu === 'currency' }}>
                <Text style={styles.currencyValue}>{currency}</Text>
              </Pressable>
            </View>
          </View>
          {openMenu === 'currency' && (
            <View style={styles.menuOptions}>
              {currencies.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    setCurrency(option);
                    setOpenMenu(null);
                  }}
                  style={styles.menuOption}>
                  <Text style={styles.menuOptionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={styles.settingRow}>
            <SettingCopy
              title="هشدار کمبود موجودی"
              description="حد پیش‌فرض برای اجناس"
            />
            <View style={styles.settingControl}>
              <Pressable
                onPress={() => setLowStockAlert((enabled) => !enabled)}
                style={styles.switchTrack}
                accessibilityRole="switch"
                accessibilityState={{ checked: lowStockAlert }}>
                <View
                  style={[
                    styles.switchThumb,
                    lowStockAlert && styles.enabledSwitchThumb,
                  ]}
                />
              </Pressable>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, styles.shopSectionTitle]}>معلومات دکان</Text>
        <View style={styles.shopCard}>
          <View style={styles.shopField}>
            <Text style={styles.fieldLabel}>نام دکان</Text>
            <TextInput
              value={shopName}
              onChangeText={setShopName}
              style={styles.shopNameInput}
              textAlign="right"
              accessibilityLabel="نام دکان"
            />
          </View>
          <View style={styles.shopField}>
            <Text style={styles.fieldLabel}>آدرس</Text>
            <TextInput
              value={shopAddress}
              onChangeText={setShopAddress}
              placeholder="آدرس دکان"
              placeholderTextColor="#899692"
              style={styles.shopNameInput}
              textAlign="right"
              accessibilityLabel="آدرس دکان"
            />
          </View>
          <View style={styles.shopField}>
            <Text style={styles.fieldLabel}>شماره تماس</Text>
            <TextInput
              value={shopPhone}
              onChangeText={setShopPhone}
              placeholder="07XXXXXXXXX"
              placeholderTextColor="#899692"
              keyboardType="phone-pad"
              style={[styles.shopNameInput, styles.phoneInput]}
              textAlign="left"
              accessibilityLabel="شماره تماس دکان"
            />
          </View>
          <Pressable style={styles.saveShopButton} accessibilityRole="button">
            <Text style={styles.saveShopButtonText}>ذخیره معلومات دکان</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, styles.exchangeSectionTitle]}>
          ارزها و نرخ تبدیل
        </Text>
        <View style={styles.exchangeCard}>
          <View style={[styles.exchangeRow, styles.exchangeDivider]}>
            <View style={styles.exchangeCopy}>
              <Text style={styles.exchangeName}>دالر آمریکا · USD</Text>
              <Text style={styles.exchangeDescription}>نرخ دستی برای گزارش‌ها</Text>
            </View>
            <Text style={styles.exchangeValue}>AFN ۷۰</Text>
          </View>
          <View style={styles.exchangeRow}>
            <View style={styles.exchangeCopy}>
              <Text style={styles.exchangeName}>کلدار پاکستان · PKR</Text>
              <Text style={styles.exchangeDescription}>نرخ دستی برای گزارش‌ها</Text>
            </View>
            <Text style={styles.exchangeValue}>AFN ۰٫۲۵</Text>
          </View>
          <Pressable style={styles.addCurrencyButton} accessibilityRole="button">
            <Text style={styles.addCurrencyText}>+ افزودن ارز</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, styles.backupSectionTitle]}>
          پشتیبان‌گیری و چاپ
        </Text>
        <View style={styles.backupCard}>
          <View style={[styles.backupRow, styles.backupDivider]}>
            <View style={styles.backupCopy}>
              <Text style={styles.backupTitle}>پشتیبان‌گیری دستی</Text>
              <Text style={styles.backupDescription}>
                ذخیره فایل اطلاعات روی دستگاه
              </Text>
            </View>
            <Text style={styles.backupAction}>ساخت فایل</Text>
          </View>
          <View style={styles.backupRow}>
            <View style={styles.backupCopy}>
              <Text style={styles.backupTitle}>معلومات چاپ فاکتور</Text>
              <Text style={styles.backupDescription}>لوگو و مشخصات فروشگاه</Text>
            </View>
            <Text style={styles.backupAction}>تنظیم</Text>
          </View>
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
  sectionTitle: {
    color: '#203530',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'right',
  },
  settingsCard: {
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  settingRow: {
    minHeight: 76,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  settingDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  settingCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 5,
  },
  settingTitle: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'right',
  },
  settingDescription: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'right',
  },
  settingControl: {
    minWidth: 75,
    alignItems: 'flex-start',
  },
  languageSelect: {
    minWidth: 75,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 8,
  },
  controlValue: {
    color: '#273b36',
    fontSize: 10,
  },
  chevron: {
    width: 8,
    height: 8,
    marginTop: -4,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: '#203530',
    transform: [{ rotate: '45deg' }],
  },
  menuOptions: {
    marginBottom: 6,
    marginLeft: '50%',
    borderWidth: 1,
    borderColor: '#e5ece8',
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuOption: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  menuOptionText: {
    color: '#273b36',
    fontSize: 10,
    textAlign: 'right',
  },
  directionBadge: {
    minWidth: 42,
    minHeight: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#e5f3ee',
  },
  directionText: {
    color: '#16816e',
    fontSize: 9,
  },
  currencySelect: {
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  currencyValue: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '700',
  },
  switchTrack: {
    width: 42,
    height: 23,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 3,
    borderRadius: 15,
    backgroundColor: '#16816e',
  },
  switchThumb: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: '#ffffff',
  },
  enabledSwitchThumb: {
    alignSelf: 'flex-end',
  },
  shopSectionTitle: {
    marginTop: 8,
  },
  shopCard: {
    gap: 8,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  shopField: {
    gap: 7,
  },
  fieldLabel: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'right',
  },
  shopNameInput: {
    minHeight: 48,
    paddingHorizontal: 11,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5ece8',
    color: '#81908c',
    fontSize: 10,
    writingDirection: 'rtl',
  },
  phoneInput: {
    writingDirection: 'ltr',
  },
  saveShopButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#c8e3da',
    backgroundColor: '#ffffff',
  },
  saveShopButtonText: {
    color: '#16816e',
    fontSize: 10,
    fontWeight: '700',
  },
  exchangeSectionTitle: {
    marginTop: 8,
  },
  exchangeCard: {
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  exchangeRow: {
    minHeight: 76,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  exchangeDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  exchangeCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 5,
  },
  exchangeName: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'right',
  },
  exchangeDescription: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'right',
  },
  exchangeValue: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '700',
  },
  addCurrencyButton: {
    minHeight: 46,
    justifyContent: 'center',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#edf1ef',
  },
  addCurrencyText: {
    color: '#16816e',
    fontSize: 10,
    fontWeight: '600',
  },
  backupSectionTitle: {
    marginTop: 8,
  },
  backupCard: {
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5ece8',
  },
  backupRow: {
    minHeight: 92,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  backupDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ef',
  },
  backupCopy: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 5,
  },
  backupTitle: {
    color: '#273b36',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'right',
  },
  backupDescription: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'right',
  },
  backupAction: {
    color: '#16816e',
    fontSize: 10,
    fontWeight: '600',
  },
});
