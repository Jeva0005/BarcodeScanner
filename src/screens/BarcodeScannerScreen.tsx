import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import ScanResultPanel from "../components/ScanResults";

export default function BarcodeScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [scanned, setScanned] = useState<boolean>(false);
  const [barcode, setBarcode] = useState<string>("");

  const handleBarcodeScanned = (result: BarcodeScanningResult) => {
    setScanned(true);
    setBarcode(result.data);
  };

  const scanAgain = () => {
    setBarcode("");
    setScanned(false);
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Loading camera permissions.</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.infoText}>Camera permission is required to scan.</Text>
        <ScanResultPanel barcode="" onScanAgain={requestPermission} buttonTitle="Grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />
      <ScanResultPanel barcode={barcode} onScanAgain={scanAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  infoText: {
    marginBottom: 12,
    textAlign: "center",
  },
});
