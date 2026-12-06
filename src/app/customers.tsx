import { useState } from "react";
import {
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CustomerFilter = "all" | "overdue" | "dueSoon";
type DebtCustomer = {
	id: string;
	name: string;
	initials: string;
	amount: number;
	invoiceCount: number;
	dueLabel: string;
	status: Exclude<CustomerFilter, "all">;
};

const customers: DebtCustomer[] = [
	{
		id: "farid",
		name: "فرید احمدی",
		initials: "ف",
		amount: 3000,
		invoiceCount: 2,
		dueLabel: "قرض از ۳۲ روز پیش",
		status: "overdue",
	},
	{
		id: "maryam",
		name: "مریم حسینی",
		initials: "م",
		amount: 2400,
		invoiceCount: 1,
		dueLabel: "سررسید: فردا",
		status: "dueSoon",
	},
	{
		id: "ali",
		name: "علی محمدی",
		initials: "ع",
		amount: 1800,
		invoiceCount: 3,
		dueLabel: "قرض از ۸ روز پیش",
		status: "overdue",
	},
	{
		id: "nawaleh",
		name: "نواله صافی",
		initials: "ن",
		amount: 1200,
		invoiceCount: 1,
		dueLabel: "قرض از ۲۱ روز پیش",
		status: "overdue",
	},
];

const filters: { key: CustomerFilter; label: string }[] = [
	{ key: "all", label: "همه" },
	{ key: "overdue", label: "سررسید گذشته" },
	{ key: "dueSoon", label: "نزدیک سررسید" },
];

const currencies = [
	{ code: "AFN", label: "افغانۍ AFN" },
	{ code: "USD", label: "دالر USD" },
];

const numberFormatter = new Intl.NumberFormat("fa-IR");

function formatAmount(amount: number) {
	return numberFormatter.format(amount);
}

function CustomerRow({
	customer,
	isLast,
}: {
	customer: DebtCustomer;
	isLast: boolean;
}) {
	return (
		<View style={[styles.customerRow, !isLast && styles.customerDivider]}>
			<View style={styles.customerAvatar}>
				<Text style={styles.customerInitial}>{customer.initials}</Text>
			</View>
			<View style={styles.customerCopy}>
				<Text style={styles.customerName}>{customer.name}</Text>
				<Text style={styles.customerDue}>{customer.dueLabel}</Text>
			</View>
			<View style={styles.customerDebt}>
				<Text style={styles.debtAmount}>{formatAmount(customer.amount)}</Text>
				<Text style={styles.debtDetail}>
					از {formatAmount(customer.invoiceCount)} فاکتور
				</Text>
			</View>
		</View>
	);
}

export default function CustomersScreen() {
	const [selectedFilter, setSelectedFilter] = useState<CustomerFilter>("all");
	const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0].id);
	const [paymentAmount, setPaymentAmount] = useState(formatAmount(1000));
	const [currencyCode, setCurrencyCode] = useState("AFN");
	const [openSelector, setOpenSelector] = useState<
		"customer" | "currency" | null
	>(null);

	const visibleCustomers = customers.filter(
		(customer) =>
			selectedFilter === "all" || customer.status === selectedFilter,
	);
	const selectedCustomer =
		customers.find((customer) => customer.id === selectedCustomerId) ??
		customers[0];
	const selectedCurrency =
		currencies.find((currency) => currency.code === currencyCode) ??
		currencies[0];

	return (
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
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
						<Text style={styles.pageTitle}>مشتریان و قرضه</Text>
						<Text style={styles.pageSubtitle}>حساب‌ها و پرداخت‌های مرحله‌ای</Text>
					</View>
					<Text style={styles.addCustomer}>+ مشتری جدید</Text>
				</View>

				<View style={styles.summaryRow}>
					<View style={styles.summaryCard}>
						<Text style={styles.summaryLabel}>مجموع طلب</Text>
						<View style={styles.summaryValueRow}>
							<Text style={styles.summaryValue}>{formatAmount(8400)}</Text>
							<Text style={styles.summaryUnit}>اف</Text>
						</View>
					</View>
					<View style={styles.summaryCard}>
						<Text style={styles.summaryLabel}>مشتری بدهکار</Text>
						<View style={styles.summaryValueRow}>
							<Text style={styles.summaryValue}>۵</Text>
							<Text style={styles.summaryUnit}>نفر</Text>
						</View>
					</View>
				</View>

				<View style={styles.sectionHeading}>
					<Text style={styles.sectionLink}>سر رسید↑</Text>
					<Text style={styles.sectionTitle}>بدهکاران · قدیمی‌ترین</Text>
				</View>

				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					contentContainerStyle={styles.filterList}
				>
					{filters.map((filter) => {
						const selected = selectedFilter === filter.key;
						return (
							<Pressable
								key={filter.key}
								onPress={() => setSelectedFilter(filter.key)}
								accessibilityRole="button"
								accessibilityState={{ selected }}
								style={[
									styles.filterChip,
									selected && styles.selectedFilterChip,
								]}
							>
								<Text
									style={[
										styles.filterText,
										selected && styles.selectedFilterText,
									]}
								>
									{filter.label}
								</Text>
							</Pressable>
						);
					})}
				</ScrollView>

				<View style={styles.customerList}>
					{visibleCustomers.length > 0 ? (
						visibleCustomers.map((customer, index) => (
							<CustomerRow
								key={customer.id}
								customer={customer}
								isLast={index === visibleCustomers.length - 1}
							/>
						))
					) : (
						<View style={styles.emptyState}>
							<Text style={styles.emptyText}>
								مشتری‌ای با این وضعیت پیدا نشد.
							</Text>
						</View>
					)}
				</View>

				<Text style={styles.paymentTitle}>ثبت پرداخت مشتری</Text>
				<View style={styles.paymentCard}>
					<Text style={styles.fieldLabel}>انتخاب مشتری</Text>
					<Pressable
						onPress={() =>
							setOpenSelector((current) =>
								current === "customer" ? null : "customer",
							)
						}
						style={styles.selectField}
						accessibilityRole="button"
						accessibilityState={{ expanded: openSelector === "customer" }}
					>
						<View style={styles.selectArrow} />
						<Text style={styles.selectValue}>{selectedCustomer.name}</Text>
					</Pressable>
					{openSelector === "customer" && (
						<View style={styles.optionsList}>
							{customers.map((customer) => (
								<Pressable
									key={customer.id}
									onPress={() => {
										setSelectedCustomerId(customer.id);
										setOpenSelector(null);
									}}
									style={styles.optionRow}
								>
									<Text style={styles.optionText}>{customer.name}</Text>
								</Pressable>
							))}
						</View>
					)}

					<View style={styles.paymentFieldsRow}>
						<View style={styles.paymentField}>
							<Text style={styles.fieldLabel}>مبلغ پرداخت</Text>
							<TextInput
								value={paymentAmount}
								onChangeText={setPaymentAmount}
								placeholder="۱٬۰۰۰"
								placeholderTextColor="#899692"
								keyboardType="numeric"
								style={styles.paymentAmountInput}
								textAlign="right"
								accessibilityLabel="مبلغ پرداخت"
							/>
						</View>
						<View style={styles.paymentField}>
							<Text style={styles.fieldLabel}>ارز</Text>
							<Pressable
								onPress={() =>
									setOpenSelector((current) =>
										current === "currency" ? null : "currency",
									)
								}
								style={styles.selectField}
								accessibilityRole="button"
								accessibilityState={{ expanded: openSelector === "currency" }}
							>
								<View style={styles.selectArrow} />
								<Text style={styles.selectValue}>{selectedCurrency.label}</Text>
							</Pressable>
							{openSelector === "currency" && (
								<View style={styles.optionsList}>
									{currencies.map((currency) => (
										<Pressable
											key={currency.code}
											onPress={() => {
												setCurrencyCode(currency.code);
												setOpenSelector(null);
											}}
											style={styles.optionRow}
										>
											<Text style={styles.optionText}>{currency.label}</Text>
										</Pressable>
									))}
								</View>
							)}
						</View>
					</View>

					<Text style={styles.paymentHint}>
						پرداخت به قدیمی‌ترین فاکتور قرضی تخصیص می‌یابد. رسید پرداخت صادر
						می‌شود.
					</Text>
					<Pressable style={styles.paymentButton} accessibilityRole="button">
						<Text style={styles.paymentButtonText}>ثبت پرداخت و صدور رسید</Text>
					</Pressable>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: "#f4f7f5",
	},
	scrollView: {
		flex: 1,
	},
	content: {
		width: "100%",
		maxWidth: 480,
		alignSelf: "center",
		paddingHorizontal: 13,
		paddingBottom: 120,
		gap: 12,
	},
	header: {
		minHeight: 55,
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingTop: 4,
	},
	headerActions: {
		flexDirection: "row",
		gap: 8,
	},
	headerIcon: {
		width: 40,
		height: 40,
		borderRadius: 14,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
		alignItems: "center",
		justifyContent: "center",
	},
	headerIconText: {
		color: "#177f6d",
		fontSize: 16,
		fontWeight: "700",
	},
	brand: {
		flexDirection: "row",
		alignItems: "center",
		gap: 9,
	},
	brandName: {
		color: "#172d29",
		textAlign: "right",
		fontSize: 15,
		fontWeight: "800",
	},
	brandCaption: {
		color: "#7c8b87",
		textAlign: "right",
		fontSize: 9,
		marginTop: 2,
	},
	brandMark: {
		width: 40,
		height: 40,
		borderRadius: 14,
		backgroundColor: "#16816e",
		alignItems: "center",
		justifyContent: "center",
	},
	brandMarkText: {
		color: "#ffffff",
		fontSize: 20,
		fontWeight: "800",
	},
	pageTitleRow: {
		minHeight: 48,
		flexDirection: "row-reverse",
		justifyContent: "space-between",
		alignItems: "center",
	},
	pageTitleCopy: {
		alignItems: "flex-end",
		gap: 2,
	},
	pageTitle: {
		color: "#1b302c",
		fontSize: 21,
		fontWeight: "800",
		textAlign: "right",
	},
	pageSubtitle: {
		color: "#7c8b87",
		fontSize: 10,
		textAlign: "right",
	},
	addCustomer: {
		color: "#16816e",
		fontSize: 10,
		fontWeight: "600",
	},
	summaryRow: {
		flexDirection: "row-reverse",
		justifyContent: "space-between",
	},
	summaryCard: {
		width: "48.5%",
		minHeight: 92,
		justifyContent: "space-between",
		alignItems: "flex-end",
		padding: 13,
		borderRadius: 17,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
	},
	summaryLabel: {
		color: "#81908c",
		fontSize: 10,
		textAlign: "right",
	},
	summaryValueRow: {
		flexDirection: "row-reverse",
		alignItems: "baseline",
		gap: 4,
	},
	summaryValue: {
		color: "#203530",
		fontSize: 20,
		fontWeight: "900",
	},
	summaryUnit: {
		color: "#203530",
		fontSize: 12,
		fontWeight: "700",
	},
	sectionHeading: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: 4,
	},
	sectionTitle: {
		color: "#203530",
		fontSize: 14,
		fontWeight: "800",
		textAlign: "right",
	},
	sectionLink: {
		color: "#16816e",
		fontSize: 9,
		fontWeight: "600",
	},
	filterList: {
		minWidth: "100%",
		flexDirection: "row-reverse",
		alignItems: "center",
		justifyContent: "flex-start",
		gap: 7,
		paddingVertical: 1,
	},
	filterChip: {
		minHeight: 32,
		paddingHorizontal: 13,
		borderRadius: 18,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
		alignItems: "center",
		justifyContent: "center",
	},
	selectedFilterChip: {
		backgroundColor: "#16816e",
		borderColor: "#16816e",
	},
	filterText: {
		color: "#71817c",
		fontSize: 9,
		textAlign: "center",
	},
	selectedFilterText: {
		color: "#ffffff",
		fontWeight: "700",
	},
	customerList: {
		paddingHorizontal: 14,
		borderRadius: 19,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
	},
	customerRow: {
		minHeight: 71,
		flexDirection: "row-reverse",
		alignItems: "center",
		gap: 10,
	},
	customerDivider: {
		borderBottomWidth: 1,
		borderBottomColor: "#edf1ef",
	},
	customerAvatar: {
		width: 44,
		height: 44,
		borderRadius: 15,
		backgroundColor: "#e5f3ee",
		alignItems: "center",
		justifyContent: "center",
	},
	customerInitial: {
		color: "#16816e",
		fontSize: 16,
		fontWeight: "700",
	},
	customerCopy: {
		flex: 1,
		alignItems: "flex-end",
		gap: 5,
	},
	customerName: {
		color: "#203530",
		fontSize: 10,
		fontWeight: "800",
		textAlign: "right",
	},
	customerDue: {
		color: "#81908c",
		fontSize: 8,
		textAlign: "right",
	},
	customerDebt: {
		minWidth: 54,
		alignItems: "flex-start",
		gap: 5,
	},
	debtAmount: {
		color: "#273b36",
		fontSize: 10,
		fontWeight: "800",
	},
	debtDetail: {
		color: "#81908c",
		fontSize: 8,
	},
	emptyState: {
		minHeight: 130,
		alignItems: "center",
		justifyContent: "center",
	},
	emptyText: {
		color: "#81908c",
		fontSize: 10,
	},
	paymentTitle: {
		marginTop: 1,
		color: "#203530",
		fontSize: 14,
		fontWeight: "800",
		textAlign: "right",
	},
	paymentCard: {
		gap: 10,
		padding: 16,
		borderRadius: 20,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
	},
	fieldLabel: {
		color: "#273b36",
		fontSize: 9,
		fontWeight: "700",
		textAlign: "right",
	},
	selectField: {
		minHeight: 49,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 10,
		borderRadius: 14,
		borderWidth: 1,
		borderColor: "#e5ece8",
	},
	selectArrow: {
		width: 8,
		height: 8,
		marginLeft: 2,
		marginTop: -4,
		borderRightWidth: 1.5,
		borderBottomWidth: 1.5,
		borderColor: "#203530",
		transform: [{ rotate: "45deg" }],
	},
	selectValue: {
		color: "#273b36",
		fontSize: 10,
		textAlign: "right",
	},
	optionsList: {
		marginTop: -4,
		borderWidth: 1,
		borderColor: "#e5ece8",
		borderRadius: 13,
		overflow: "hidden",
	},
	optionRow: {
		minHeight: 40,
		justifyContent: "center",
		paddingHorizontal: 11,
		borderBottomWidth: 1,
		borderBottomColor: "#edf1ef",
	},
	optionText: {
		color: "#273b36",
		fontSize: 10,
		textAlign: "right",
	},
	paymentFieldsRow: {
		flexDirection: "row-reverse",
		justifyContent: "space-between",
		gap: 10,
	},
	paymentField: {
		flex: 1,
		gap: 7,
	},
	paymentAmountInput: {
		minHeight: 49,
		paddingHorizontal: 10,
		borderRadius: 14,
		borderWidth: 1,
		borderColor: "#e5ece8",
		color: "#81908c",
		fontSize: 10,
		writingDirection: "rtl",
	},
	paymentHint: {
		color: "#81908c",
		fontSize: 9,
		lineHeight: 16,
		textAlign: "right",
	},
	paymentButton: {
		minHeight: 50,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 15,
		backgroundColor: "#16816e",
	},
	paymentButtonText: {
		color: "#ffffff",
		fontSize: 11,
		fontWeight: "800",
	},
});
