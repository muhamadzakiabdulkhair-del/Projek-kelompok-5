import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/app-button";
import { AppInput } from "@/components/app-input";
import { AuthLayout } from "@/components/auth-layout";
import { EMAIL_REGEX, LoginForm } from "@/components/login-form";
import { colors, radius } from "@/constants/palette";
import { useAuth } from "@/context/auth";

type Tab = "login" | "register";
type RegErrors = {
  name?: string;
  email?: string;
  tglLahir?: string;
  password?: string;
  confirm?: string;
};

export default function LoginScreen() {
  const { daftar } = useAuth();
  const [tab, setTab] = useState<Tab>("login");
  const [justRegistered, setJustRegistered] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<RegErrors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  // Hitung umur dari string DD/MM/YYYY
  function hitungUmur(tgl: string): number | null {
    const parts = tgl.split("/");
    if (parts.length !== 3) return null;
    const [d, m, y] = parts.map(Number);
    if (!d || !m || !y || y < 1900) return null;
    const lahir = new Date(y, m - 1, d);
    if (isNaN(lahir.getTime())) return null;
    const today = new Date();
    let umur = today.getFullYear() - lahir.getFullYear();
    const belumUlangTahun =
      today.getMonth() < lahir.getMonth() ||
      (today.getMonth() === lahir.getMonth() && today.getDate() < lahir.getDate());
    if (belumUlangTahun) umur--;
    return umur;
  }

  // Format input tanggal otomatis: 01/01/2000
  function handleTglLahir(text: string) {
    const digits = text.replace(/\D/g, "").slice(0, 8);
    let formatted = digits;
    if (digits.length > 2) formatted = digits.slice(0, 2) + "/" + digits.slice(2);
    if (digits.length > 4) formatted = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
    setTglLahir(formatted);
  }

  async function register() {
    const e: RegErrors = {};
    if (!name.trim()) e.name = "Nama lengkap wajib diisi.";
    if (!email.trim()) e.email = "Email wajib diisi.";
    else if (!EMAIL_REGEX.test(email.trim()))
      e.email = "Format email belum benar.";
    // Validasi tanggal lahir
    if (!tglLahir.trim()) {
      e.tglLahir = "Tanggal lahir wajib diisi.";
    } else {
      const umur = hitungUmur(tglLahir);
      if (umur === null) {
        e.tglLahir = "Format tanggal tidak valid. Gunakan DD/MM/YYYY.";
      } else if (umur < 18) {
        e.tglLahir = `Kamu harus berusia minimal 18 tahun untuk mendaftar. (Usia kamu: ${umur} tahun)`;
      }
    }
    if (!password) e.password = "Kata sandi wajib diisi.";
    else if (password.length < 8) e.password = "Minimal 8 karakter.";
    if (confirm !== password) e.confirm = "Konfirmasi kata sandi tidak cocok.";
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    try {
      const hasil = await daftar(
        name.trim(),
        email.trim().toLowerCase(),
        password,
      );
      if (hasil.ok) {
        setJustRegistered(email.trim().toLowerCase());
        setPesanSukses(
          hasil.perluVerifikasi
            ? "Pendaftaran berhasil. Cek email kamu dan klik tautan verifikasi, lalu masuk."
            : "Pendaftaran berhasil. Silakan masuk.",
        );
        setPassword("");
        setConfirm("");
        setTab("login");
      } else {
        setFormError(hasil.message);
      }
    } catch {
      setFormError("Tidak dapat terhubung. Periksa koneksi internet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <View style={styles.tabs}>
        {(["login", "register"] as Tab[]).map((t) => (
          <Pressable
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === "login" ? "Masuk" : "Daftar"}
            </Text>
          </Pressable>
        ))}
      </View>

      {tab === "login" ? (
        <View>
          {justRegistered ? (
            <View style={styles.success}>
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={colors.primary}
              />
              <Text style={styles.successText}>{pesanSukses}</Text>
            </View>
          ) : null}
          <LoginForm key={justRegistered} initialEmail={justRegistered} />
        </View>
      ) : (
        <View>
          {formError ? (
            <View style={styles.banner}>
              <Ionicons name="alert-circle" size={16} color={colors.danger} />
              <Text style={styles.bannerText}>{formError}</Text>
            </View>
          ) : null}
          <AppInput
            label="Nama lengkap"
            icon="person-outline"
            placeholder="Nama kamu"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            error={errors.name}
          />
          <AppInput
            label="Email"
            icon="mail-outline"
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <AppInput
            label="Tanggal lahir"
            icon="calendar-outline"
            placeholder="DD/MM/YYYY"
            value={tglLahir}
            onChangeText={handleTglLahir}
            keyboardType="numeric"
            error={errors.tglLahir}
            hint="Minimal usia 18 tahun untuk mendaftar"
          />
          <AppInput
            label="Kata sandi"
            icon="lock-closed-outline"
            placeholder="Minimal 8 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            error={errors.password}
          />
          <AppInput
            label="Konfirmasi kata sandi"
            icon="lock-closed-outline"
            placeholder="Ulangi kata sandi"
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            autoCapitalize="none"
            error={errors.confirm}
          />
          <AppButton
            label="Daftar"
            icon="person-add-outline"
            onPress={register}
            loading={loading}
          />
        </View>
      )}
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.bg,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: 18,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: radius.sm,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontSize: 13, fontWeight: "700", color: colors.muted },
  tabTextActive: { color: colors.white },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    padding: 10,
    marginBottom: 14,
  },
  bannerText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: colors.danger,
  },
  success: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: 10,
    marginBottom: 14,
  },
  successText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
});
