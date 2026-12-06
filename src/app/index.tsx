import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const quickActions = [
	{ icon: "+", label: "فروش جدید" },
	{ icon: "▤", label: "ثبت خرید" },
	{ icon: "◉", label: "پرداخت قرض" },
	{ icon: "▦", label: "افزودن جنس" },
];

const transactions = [
	{
		icon: "↗",
		title: "فروش نقدی · #۱۴۳",
		time: "امروز، ۱۰:۳۲",
		amount: "۲٬۵۰۰+",
		kind: "income",
	},
	{
		icon: "▤",
		title: "خرید از مارکیت احمدی",
		time: "امروز، ۰۹:۱۵",
		amount: "۶٬۰۰۰-",
		kind: "expense",
	},
	{
		icon: "↙",
		title: "پرداخت قرض · فرید احمدی",
		time: "دیروز، ۱۶:۴۰",
		amount: "۱٬۰۰۰+",
		kind: "income",
	},
];

function SectionHeading({ title, link }: { title: string; link: string }) {
	return (
		<View style={styles.sectionHeading}>
			<Text style={styles.sectionLink}>{link}</Text>
			<Text style={styles.sectionTitle}>{title}</Text>
		</View>
	);
}

function StatCard({
	label,
	value,
	detail,
	unit,
}: {
	label: string;
	value: string;
	detail: string;
	unit?: string;
}) {
	return (
		<View style={styles.statCard}>
			<Text style={styles.statLabel}>{label}</Text>
			<View style={styles.statValueRow}>
				<Text style={styles.statValue} numberOfLines={1}>
					{value}
				</Text>
				{unit ? (
					<Text style={styles.statUnit} numberOfLines={1}>
						{unit}
					</Text>
				) : null}
			</View>
			<Text style={styles.statDetail} numberOfLines={1}>
				{detail}
			</Text>
		</View>
	);
}

function TransactionRow({
	icon,
	title,
	time,
	amount,
	kind,
	isLast,
}: {
	icon: string;
	title: string;
	time: string;
	amount: string;
	kind: string;
	isLast: boolean;
}) {
	return (
		<View style={[styles.transactionRow, !isLast && styles.transactionDivider]}>
			<View style={styles.transactionIcon}>
				<Text style={styles.transactionIconText}>{icon}</Text>
			</View>
			<View style={styles.transactionCopy}>
				<Text style={styles.transactionTitle}>{title}</Text>
				<Text style={styles.transactionTime}>{time}</Text>
			</View>
			<View style={styles.transactionAmount}>
				<Text
					style={[
						styles.transactionValue,
						kind === "expense" ? styles.expenseValue : styles.incomeValue,
					]}
				>
					{amount}
				</Text>
				<Text style={styles.transactionCurrency} numberOfLines={1}>
					اف
				</Text>
			</View>
		</View>
	);
}

export default function HomeScreen() {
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

				<View style={styles.greeting}>
					<View style={styles.greetingCopy}>
						<Text style={styles.greetingTitle}>سلام، صاحب دکان</Text>
						<Text style={styles.greetingCaption}>خلاصه کار امروز شما</Text>
					</View>
					<Text style={styles.greetingLink}>+ ۱۲ فروش</Text>
				</View>

				<View style={styles.salesCard}>
					<View style={styles.salesCardTop}>
						<Text style={styles.salesTitle}>فروش امروز</Text>
						<Text style={styles.currencyBadge} numberOfLines={1}>
							؋ AFN
						</Text>
					</View>
					<View style={styles.salesAmountRow}>
						<Text style={styles.salesCurrency} numberOfLines={1}>
							؋
						</Text>
						<Text style={styles.salesAmount}>۲۴٬۸۵۰</Text>
					</View>
					<Text style={styles.salesChange}>↗ ۱۲٪ بیشتر از روز گذشته</Text>
				</View>

				<View style={styles.actions}>
					{quickActions.map((action) => (
						<View key={action.label} style={styles.actionItem}>
							<View style={styles.actionButton}>
								<Text style={styles.actionIcon}>{action.icon}</Text>
							</View>
							<Text style={styles.actionLabel}>{action.label}</Text>
						</View>
					))}
				</View>

				<SectionHeading title="نیاز به توجه" link="همه هشدارها ←" />
				<View style={styles.alertCard}>
					<View style={styles.alertIcon}>
						<Text style={styles.alertIconText}>!</Text>
					</View>
					<View style={styles.alertCopy}>
						<Text style={styles.alertTitle}>موجودی ۳ جنس کم است</Text>
						<Text style={styles.alertDetail}>
							آرد، روغن و چای · بررسی موجودی
						</Text>
					</View>
				</View>

				<SectionHeading title="وضعیت دکان" link="گزارش ←" />
				<View style={styles.statsGrid}>
					<StatCard label="موجودی اجناس" value="۱۲۸" detail="جنس فعال" />
					<StatCard
						label="طلب از مشتریان"
						value="۸٬۴۰۰"
						detail="از ۵ نفر"
						unit="اف"
					/>
					<StatCard
						label="بدهی به فروشندگان"
						value="۳٬۲۰۰"
						detail="از ۲ فروشنده"
						unit="اف"
					/>
					<StatCard
						label="فروش این ماه"
						value="۱۸۶٬۵۰۰"
						detail="در ۲۶ روز"
						unit="اف"
					/>
				</View>

				<View style={styles.recentSection}>
					<SectionHeading title="آخرین تراکنش‌ها" link="مشاهده همه ←" />
					<View style={styles.transactionsCard}>
						{transactions.map((transaction, index) => (
							<TransactionRow
								key={transaction.title}
								{...transaction}
								isLast={index === transactions.length - 1}
							/>
						))}
					</View>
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
		gap: 15,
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
		width: 43,
		height: 43,
		borderRadius: 15,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e5ece8",
		alignItems: "center",
		justifyContent: "center",
	},
	headerIconText: {
		color: "#177f6d",
		fontSize: 17,
		fontWeight: "700",
	},
	brand: {
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
	},
	brandName: {
		color: "#172d29",
		textAlign: "right",
		fontSize: 17,
		fontWeight: "800",
	},
	brandCaption: {
		color: "#7c8b87",
		textAlign: "right",
		fontSize: 10,
		marginTop: 2,
	},
	brandMark: {
		width: 45,
		height: 45,
		borderRadius: 16,
		backgroundColor: "#16816e",
		alignItems: "center",
		justifyContent: "center",
	},
	brandMarkText: {
		color: "#ffffff",
		fontSize: 22,
		fontWeight: "800",
	},
	greeting: {
		minHeight: 50,
		flexDirection: "row-reverse",
		alignItems: "center",
		justifyContent: "space-between",
	},
	greetingCopy: {
		alignItems: "flex-end",
		gap: 2,
	},
	greetingTitle: {
		color: "#1b302c",
		fontSize: 22,
		fontWeight: "800",
		textAlign: "right",
	},
	greetingCaption: {
		color: "#7c8b87",
		fontSize: 12,
		textAlign: "right",
	},
	greetingLink: {
		color: "#16816e",
		fontSize: 10,
		fontWeight: "600",
	},
	salesCard: {
		minHeight: 155,
		backgroundColor: "#16816e",
		borderRadius: 21,
		paddingHorizontal: 20,
		paddingVertical: 17,
		justifyContent: "space-between",
	},
	salesCardTop: {
		flexDirection: "row-reverse",
		justifyContent: "space-between",
		alignItems: "center",
	},
	salesTitle: {
		color: "#d8eee8",
		fontSize: 12,
		fontWeight: "700",
	},
	currencyBadge: {
		overflow: "hidden",
		borderRadius: 20,
		backgroundColor: "#ffffff30",
		color: "#ffffff",
		paddingHorizontal: 11,
		paddingVertical: 6,
		fontSize: 11,
		fontWeight: "700",
		writingDirection: "rtl",
		textAlign: "right",
		flexShrink: 0,
	},
	salesAmount: {
		color: "#ffffff",
		textAlign: "right",
		fontSize: 30,
		fontWeight: "900",
		letterSpacing: 0.3,
	},
	salesAmountRow: {
		flexDirection: "row-reverse",
		flexWrap: "nowrap",
		alignItems: "baseline",
		gap: 8,
	},
	salesCurrency: {
		color: "#d8eee8",
		fontSize: 12,
		fontWeight: "700",
		writingDirection: "rtl",
		flexShrink: 0,
	},
	salesChange: {
		color: "#d8eee8",
		textAlign: "right",
		fontSize: 11,
		fontWeight: "600",
	},
	actions: {
		flexDirection: "row-reverse",
		justifyContent: "space-between",
		marginHorizontal: 3,
	},
	actionItem: {
		alignItems: "center",
		gap: 6,
		width: "23%",
	},
	actionButton: {
		width: "100%",
		height: 53,
		borderRadius: 17,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e4ebe7",
		alignItems: "center",
		justifyContent: "center",
	},
	actionIcon: {
		color: "#16816e",
		fontSize: 19,
		fontWeight: "600",
	},
	actionLabel: {
		color: "#6f7f7a",
		fontSize: 10,
		textAlign: "center",
	},
	sectionHeading: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: 1,
	},
	sectionTitle: {
		color: "#203530",
		fontSize: 15,
		fontWeight: "800",
		textAlign: "right",
	},
	sectionLink: {
		color: "#16816e",
		fontSize: 10,
		fontWeight: "600",
	},
	alertCard: {
		minHeight: 75,
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
		paddingHorizontal: 13,
		paddingVertical: 11,
		borderRadius: 17,
		backgroundColor: "#fff2df",
		borderWidth: 1,
		borderColor: "#f4dfc3",
	},
	alertIcon: {
		width: 37,
		height: 37,
		borderRadius: 13,
		backgroundColor: "#ffe2b7",
		alignItems: "center",
		justifyContent: "center",
	},
	alertIconText: {
		color: "#de8125",
		fontSize: 17,
		fontWeight: "800",
	},
	alertCopy: {
		flex: 1,
		alignItems: "flex-end",
		gap: 5,
	},
	alertTitle: {
		color: "#47351f",
		fontSize: 12,
		fontWeight: "800",
		textAlign: "right",
	},
	alertDetail: {
		color: "#9a7a58",
		fontSize: 10,
		textAlign: "right",
	},
	statsGrid: {
		flexDirection: "row-reverse",
		flexWrap: "wrap",
		justifyContent: "space-between",
		rowGap: 10,
	},
	statCard: {
		width: "48.5%",
		minHeight: 92,
		padding: 13,
		borderRadius: 17,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e6ece9",
		justifyContent: "space-between",
		alignItems: "flex-end",
	},
	statLabel: {
		color: "#81908c",
		fontSize: 10,
		textAlign: "right",
	},
	statValueRow: {
		flexDirection: "row-reverse",
		flexWrap: "nowrap",
		alignItems: "baseline",
		gap: 4,
	},
	statValue: {
		color: "#203530",
		fontSize: 20,
		fontWeight: "900",
		textAlign: "right",
	},
	statUnit: {
		color: "#203530",
		fontSize: 16,
		fontWeight: "900",
		writingDirection: "rtl",
		flexShrink: 0,
	},
	statDetail: {
		color: "#81908c",
		fontSize: 9,
		textAlign: "right",
		writingDirection: "rtl",
	},
	recentSection: {
		gap: 12,
	},
	transactionsCard: {
		paddingHorizontal: 15,
		borderRadius: 19,
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#e6ece9",
	},
	transactionRow: {
		minHeight: 74,
		flexDirection: "row-reverse",
		alignItems: "center",
		gap: 12,
	},
	transactionDivider: {
		borderBottomWidth: 1,
		borderBottomColor: "#edf1ef",
	},
	transactionIcon: {
		width: 42,
		height: 42,
		borderRadius: 15,
		backgroundColor: "#e6f4ef",
		alignItems: "center",
		justifyContent: "center",
	},
	transactionIconText: {
		color: "#16816e",
		fontSize: 17,
		fontWeight: "700",
	},
	transactionCopy: {
		flex: 1,
		alignItems: "flex-end",
		gap: 5,
	},
	transactionTitle: {
		color: "#203530",
		fontSize: 11,
		fontWeight: "700",
		textAlign: "right",
	},
	transactionTime: {
		color: "#81908c",
		fontSize: 9,
		textAlign: "right",
	},
	transactionAmount: {
		minWidth: 60,
		alignItems: "flex-start",
		gap: 5,
	},
	transactionValue: {
		fontSize: 11,
		fontWeight: "800",
	},
	incomeValue: {
		color: "#16816e",
	},
	expenseValue: {
		color: "#203530",
	},
	transactionCurrency: {
		color: "#81908c",
		fontSize: 9,
		writingDirection: "rtl",
		flexShrink: 0,
	},
});
