import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';

export default function AppTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs>
      <TabSlot style={styles.tabSlot} />
      <TabList asChild>
        <CustomTabList bottomInset={insets.bottom}>
          <TabTrigger name="home" href="/" asChild>
            <TabButton icon="⌂">داشبورد</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton icon="▦">اجناس</TabButton>
          </TabTrigger>
          <TabTrigger name="sale" href="/sale" asChild>
            <TabButton icon="↗">ثبت فروش</TabButton>
          </TabTrigger>
          <TabTrigger name="customers" href="/customers" asChild>
            <TabButton icon="♙">مشتریان و قرضه</TabButton>
          </TabTrigger>
          <TabTrigger name="settings" href="/settings" asChild>
            <TabButton icon="⚙">تنظیمات</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  children,
  isFocused,
  icon,
  ref,
  ...props
}: TabTriggerSlotProps & { icon: string }) {
  void ref;

  return (
    <Pressable {...props} style={styles.tabButton}>
      <Text style={[styles.tabIcon, isFocused && styles.selectedTabIcon]}>{icon}</Text>
      <Text style={[styles.tabLabel, isFocused && styles.selectedTabLabel]}>{children}</Text>
    </Pressable>
  );
}

function StaticTab({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.tabButton}>
      <Text style={styles.tabIcon}>{icon}</Text>
      <Text style={styles.tabLabel}>{label}</Text>
    </View>
  );
}

function CustomTabList({
  bottomInset,
  ...props
}: TabListProps & { bottomInset: number }) {
  const { style, children, ...containerProps } = props;

  return (
    <View
      {...containerProps}
      style={[
        styles.tabListContainer,
        { paddingBottom: Math.max(bottomInset, 8) },
        style,
      ]}>
      <View style={styles.tabList}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabSlot: {
    height: '100%',
  },
  tabListContainer: {
    position: 'absolute',
    bottom: 0,
    zIndex: 5,
    elevation: 5,
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#e6ece9',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabList: {
    width: '100%',
    maxWidth: MaxContentWidth,
    minHeight: 66,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
  },
  tabButton: {
    flex: 1,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabIcon: {
    color: '#81908c',
    fontSize: 16,
  },
  selectedTabIcon: {
    color: '#16816e',
  },
  tabLabel: {
    color: '#81908c',
    fontSize: 9,
    textAlign: 'center',
  },
  selectedTabLabel: {
    color: '#16816e',
    fontWeight: '700',
  },
});
