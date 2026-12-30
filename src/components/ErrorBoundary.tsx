import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
interface Props { children: React.ReactNode; }
interface State { hasError: boolean; }
export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(): State { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.subtitle}>An unexpected error occurred in TutorHub.</Text>
          <Pressable onPress={() => this.setState({ hasError: false })} style={styles.btn}>
            <Text style={styles.btnText}>Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "700", color: "#0F172A" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 6, marginBottom: 20, textAlign: "center" },
  btn: { backgroundColor: "#1E3A8A", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  btnText: { color: "#FFFFFF", fontWeight: "700" },
});
