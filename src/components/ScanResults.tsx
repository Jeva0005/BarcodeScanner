import { Button, StyleSheet, Text, View } from "react-native";

type Props = {
  barcode: string;
  onScanAgain: () => void;
  buttonTitle?: string;
};

export default function ScanResultPanel({
  barcode,
  onScanAgain,
  buttonTitle = "Scan again",
}: Props) {
  return (
    <View style={styles.overlay}>
      <Text style={styles.label}>Barcode: {barcode ? barcode : "—"}</Text>
      <Button title={buttonTitle} onPress={onScanAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    gap: 10,
    backgroundColor: "#00000099",
  },
  label: {
    color: "white",
    fontSize: 18,
  },
});
