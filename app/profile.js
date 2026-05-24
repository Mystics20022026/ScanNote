import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function Profile() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      Alert.alert("Error", "Could not load the user profile.");
      router.replace("/login");
      return;
    }

    setEmail(user.email || "");
    setFullName(user.user_metadata?.full_name || "");
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);

    const updates = {
      data: {
        full_name: fullName,
      },
    };

    if (newPassword.trim() !== "") {
      updates.password = newPassword;
    }

    const { error } = await supabase.auth.updateUser(updates);

    setSaving(false);

    if (error) {
      Alert.alert("Error", error.message);
      return;
    }

    setNewPassword("");
    Alert.alert("Success", "Profile updated successfully.");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#F1F5F9", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2544AD" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F5F9" }}>
      <View style={{
        backgroundColor: "#2544AD",
        paddingVertical: 35,
        alignItems: "center",
        marginHorizontal: 10,
        marginTop: 10,
        borderRadius: 15,
      }}>
        <Text style={{ fontSize: 30, fontWeight: "bold", color: "#fff" }}>
          Profile
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{
          backgroundColor: "#E9F0F8",
          padding: 22,
          borderRadius: 15,
          elevation: 2,
        }}>
          <Text style={{ color: "#555", fontSize: 13, fontWeight: "700", marginBottom: 8 }}>
            EMAIL
          </Text>

          <TextInput
            value={email}
            editable={false}
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#CBD5E1",
              borderRadius: 10,
              padding: 14,
              fontSize: 16,
              color: "#64748B",
              marginBottom: 18,
            }}
          />

          <Text style={{ color: "#555", fontSize: 13, fontWeight: "700", marginBottom: 8 }}>
            FULL NAME
          </Text>

          <TextInput
            placeholder="Enter your full name"
            placeholderTextColor="#94A3B8"
            value={fullName}
            onChangeText={setFullName}
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#CBD5E1",
              borderRadius: 10,
              padding: 14,
              fontSize: 16,
              color: "#1E2937",
              marginBottom: 18,
            }}
          />

          <Text style={{ color: "#555", fontSize: 13, fontWeight: "700", marginBottom: 8 }}>
            NEW PASSWORD
          </Text>

          <TextInput
            placeholder="Leave empty to keep current password"
            placeholderTextColor="#94A3B8"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#CBD5E1",
              borderRadius: 10,
              padding: 14,
              fontSize: 16,
              color: "#1E2937",
              marginBottom: 20,
            }}
          />

          <TouchableOpacity
            onPress={handleSave}
            disabled={saving}
            style={{
              backgroundColor: "#2544AD",
              paddingVertical: 16,
              borderRadius: 10,
              alignItems: "center",
              marginBottom: 12,
              opacity: saving ? 0.7 : 1,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
              {saving ? "Saving..." : "Save Changes"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              backgroundColor: "#CBD5E1",
              paddingVertical: 16,
              borderRadius: 10,
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Text style={{ color: "#1E2937", fontWeight: "bold", fontSize: 16 }}>
              Back
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleLogout}
            style={{
              backgroundColor: "#EF4444",
              paddingVertical: 16,
              borderRadius: 10,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}