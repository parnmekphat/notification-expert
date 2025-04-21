import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as Keychain from "react-native-keychain";


const ServiceScreen = ({ navigation }) => {
  const [hosName, setHosName] = useState("");
  const [detail, setDetail] = useState("");
  const [anyDesk, setAnyDesk] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(new Date());
  const [mode, setMode] = useState("date");
  const [show, setShow] = useState(false);
  const [image, setImage] = useState(null);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode("date");
  };

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    var serviceId = null;

    // Check if all fields are filled
    if (!hosName || !detail || !phone) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    // console.log("hosName", hosName);
    // console.log("detail", detail);
    // console.log("anyDesk", anyDesk);
    // console.log("phone", phone);
    // console.log("date", date.toISOString());
    // console.log("image", image);

    // Check if phone number is valid
    if (phone.length !== 10) {
      alert("กรุณากรอกเบอร์โทรให้ถูกต้อง");
      return;
    }

    // Get user credentials from Keychain
    const credentials = await Keychain.getGenericPassword();
    if (!credentials) {
      alert("ไม่พบข้อมูลผู้ใช้ใน Keychain");
      return;
    }
    const { password } = credentials;

    try {
      // Fetch API to send data
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/service/InsertService",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${password}`,
          },
          body: JSON.stringify({
            hosName,
            detail,
            // Get only the date part from the date object
            date: date.toISOString().split("T")[0],
            tel: phone,
            anydesk: anyDesk ? anyDesk : null,
          }),
        }
      );
      const data = await response.json();
      serviceId = data.serviceId;
      console.log("Service ID:", serviceId);

      // Check if image is selected
      if (!image) {
        Alert.alert("ส่งข้อมูลเรียบร้อยแล้ว");
        navigation.navigate("ServiceSummary");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล");
      return;
    }
    // Upload image if selected (jpeg, png, etc.)
    if (image) {
      try {
        const formData = new FormData();
        // Check the file type and set the correct MIME type
        const fileType = image.split(".").pop();
        const mimeType = fileType === "jpg" ? "image/jpeg" : "image/png";
        formData.append("image", {
          uri: image,
          name: `service_${serviceId}.${fileType}`,
          type: mimeType,
        });

        const response = await fetch(
          `https://smarteasyopd.com/ExpertMobileApp/api/v1/service/upload-image?serviceId=${serviceId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "multipart/form-data",
            },
            body: formData,
          }
        );

        console.log("Image upload response:", response);
        const responseData = await response.json();

        Alert.alert("ส่งข้อมูลเรียบร้อยแล้ว");
        navigation.navigate("ServiceSummary");
      } catch (error) {
        console.error("Error uploading image:", error);
        Alert.alert("เกิดข้อผิดพลาดในการอัปโหลดภาพ");
      }

      
      
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView style={{ width: "100%" }}>
          <View style={styles.box}>
            <Text style={styles.title}>ชื่อสถานพยาบาล</Text>
            <TextInput
              style={styles.input}
              placeholder="กรอกชื่อสถานพยาบาล"
              value={hosName}
              onChange={(text) => setHosName(text.nativeEvent.text)}
            />
          </View>

          <View style={styles.box}>
            <Text style={styles.title}>วันที่เกิดเหตุ</Text>
            <TouchableOpacity onPress={showDatepicker}>
              <TextInput
                style={styles.input}
                placeholder="เลือกวันที่"
                editable={false}
                value={date.toLocaleDateString()}
              />
              {show && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={date}
                  mode={mode}
                  is24Hour={true}
                  onChange={onChange}
                />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.box}>
            <Text style={styles.title}>รายละเอียด</Text>
            <TextInput
              style={[styles.input, { height: 100 }]}
              placeholder="กรอกรายละเอียด"
              onChange={(text) => setDetail(text.nativeEvent.text)}
              value={detail}
              multiline={true}
            />
          </View>

          <View style={styles.box}>
            <Text style={styles.title}>AnyDesk (ถ้ามี)</Text>
            <TextInput
              inputMode="tel"
              style={styles.input}
              placeholder="กรอก AnyDesk"
              value={anyDesk}
              onChange={(text) => setAnyDesk(text.nativeEvent.text)}
            />
          </View>

          <View style={styles.box}>
            <Text style={styles.title}>เบอร์โทรติดต่อกลับ</Text>
            <TextInput
              maxLength={10}
              inputMode="tel"
              style={styles.input}
              placeholder="กรอกเบอร์โทร"
              value={phone}
              onChange={(text) => setPhone(text.nativeEvent.text)}
            />
          </View>

          {/* Upload Image */}
          <View style={styles.box}>
            <Text style={styles.title}>รูปภาพ (ถ้ามี)</Text>
            <TouchableOpacity onPress={pickImage} style={styles.input}>
              <Text style={{ marginTop: 10 }}>
                {image ? "เลือกไฟล์ภาพแล้ว" : "เลือกไฟล์ภาพ"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.box}>
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={{ color: "#fff", fontSize: 16 }}>ส่งข้อมูล</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  box: {
    width: "100%",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#4894FE",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
});

export default ServiceScreen;
