import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/features/cart/store";
import { createOrder } from "@/api/orders";
import { buildOrderMessage, openWhatsApp } from "@/lib/whatsapp";
import { formatRupees } from "@/lib/format";
import { BRAND, TEXT, MUTED, BORDER } from "@/theme";

const PHONE_RE = /^[0-9+\-\s()]{7,20}$/;

export default function CheckoutScreen() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const clear = useCartStore((s) => s.clear);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validate(): string | null {
    if (name.trim().length < 2) return "Please enter your name.";
    if (!PHONE_RE.test(phone.trim())) return "Please enter a valid phone number.";
    if (address.trim().length < 5) return "Please enter a full delivery address.";
    if (items.length === 0) return "Your cart is empty.";
    return null;
  }

  async function onSubmit() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const order = await createOrder({
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerAddress: address.trim(),
        notes: notes.trim(),
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          weight: i.weight,
          quantity: i.quantity,
          price: i.price,
        })),
      });

      // Order placed — build the WhatsApp message from the server's trusted totals.
      const message = buildOrderMessage(
        order.items.map((i) => ({
          name: i.name,
          weight: i.weight,
          quantity: i.quantity,
          price: i.price,
        })),
        order.subtotal,
        {
          name: order.customerName,
          phone: order.customerPhone,
          address: order.customerAddress,
          notes: order.notes,
        }
      );

      clear();
      await openWhatsApp(message);
      router.replace("/");
      Alert.alert(
        "Order placed",
        "Your order was sent. Complete the chat on WhatsApp to confirm."
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not place the order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Delivery details</Text>

        <Field label="Full name" value={name} onChangeText={setName} placeholder="Your name" />
        <Field
          label="Phone number"
          value={phone}
          onChangeText={setPhone}
          placeholder="e.g. 9876543210"
          keyboardType="phone-pad"
        />
        <Field
          label="Delivery address"
          value={address}
          onChangeText={setAddress}
          placeholder="House / street / city / pincode"
          multiline
        />
        <Field
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything we should know?"
          multiline
        />

        <View style={styles.subtotalRow}>
          <Text style={styles.subtotalLabel}>Subtotal</Text>
          <Text style={styles.subtotalValue}>{formatRupees(subtotal)}</Text>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          style={[styles.submit, submitting && styles.submitDisabled]}
          onPress={onSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Place order via WhatsApp</Text>
          )}
        </Pressable>
        <Text style={styles.hint}>
          Your order is sent to us on WhatsApp; we confirm availability and send a payment link.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  ...props
}: {
  label: string;
} & React.ComponentProps<typeof TextInput>) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, props.multiline && styles.inputMultiline]}
        placeholderTextColor={MUTED}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 4, paddingBottom: 40 },
  heading: { fontSize: 18, fontWeight: "800", color: TEXT, marginBottom: 8 },
  field: { marginBottom: 12 },
  label: { fontSize: 14, fontWeight: "600", color: TEXT, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: TEXT,
    backgroundColor: "#fff",
  },
  inputMultiline: { minHeight: 80, textAlignVertical: "top" },
  subtotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  subtotalLabel: { fontSize: 16, color: MUTED },
  subtotalValue: { fontSize: 20, fontWeight: "800", color: TEXT },
  error: { color: "#dc2626", marginBottom: 8 },
  submit: {
    backgroundColor: BRAND,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  submitDisabled: { opacity: 0.7 },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "800" },
  hint: { fontSize: 13, color: MUTED, textAlign: "center", marginTop: 12, lineHeight: 18 },
});
