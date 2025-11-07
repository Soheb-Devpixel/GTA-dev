import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
  Image,
  ScrollView,
} from "react-native";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../theme/Metrics";
import { Colors } from "../theme/color";

// ✅ Correct image references
const getImage = (key: string) => {
  switch (key) {
    case "logo":
      return require("../assets/images/image3.png");
    case "instagram":
      return require("../assets/images/instagram.png");
    case "youtube":
      return require("../assets/images/Social Media.png");
    case "x":
      return require("../assets/images/x.png");
    case "facebook":
      return require("../assets/images/facebook.png");
    case "call":
      return require("../assets/images/call.png");
    case "mail":
      return require("../assets/images/mail.png");
    case "link":
      return require("../assets/images/link.png");
    case "arrow_down":
      return require("../assets/images/keyboard_arrow_down.png");
    default:
      return require("../assets/images/x.png");
  }
};

export default function MenuScreen() {
  const [contactExpanded, setContactExpanded] = useState(false);
  const [email, setEmail] = useState("");

  const handleSend = () => {
    console.log("Subscribed:", email);
    setEmail("");
  };

  const handleSocialPress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 🧭 TOP CONTAINER */}
      <View style={styles.topContainer}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={getImage("logo")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Menu List */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>About Us</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Membership</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>Leadership</Text>
          </TouchableOpacity>

          {/* Contact Us Dropdown */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setContactExpanded(!contactExpanded)}
          >
            <Text style={styles.menuText}>Contact us</Text>
            <Image
              source={getImage("arrow_down")}
              style={[
                styles.dropdownIcon,
                contactExpanded && { transform: [{ rotate: "180deg" }] },
              ]}
            />
          </TouchableOpacity>

          {/* Divider line */}
          <View style={styles.dividerLine} />

          {contactExpanded && (
            <View style={styles.contactContainer}>
              <View style={styles.contactRow}>
                <Image source={getImage("link")} style={styles.contactIcon} />
                <Text style={styles.contactText}>Get in Touch</Text>
              </View>
              <View style={styles.contactRow}>
                <Image source={getImage("mail")} style={styles.contactIcon} />
                <Text style={styles.contactText}>
                  contact@globaltelangana.org
                </Text>
              </View>
              <View style={styles.contactRow}>
                <Image source={getImage("call")} style={styles.contactIcon} />
                <Text style={styles.contactText}>+91 98765 43210</Text>
              </View>
            </View>
          )}
        </View>

        {/* Newsletter */}
        <View style={styles.newsletterSection}>
          <Text style={styles.newsTitle}>Subscribe To Newsletter</Text>
          <View style={styles.newsForm}>
            <TextInput
              placeholder="Email"
              placeholderTextColor="#999"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 🌐 SOCIAL SECTION */}
      <View style={styles.bottomContainer}>
        <Text style={styles.followText}>Follow us on</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity
            onPress={() =>
              handleSocialPress("https://www.instagram.com/globaltelangana/")
            }
          >
            <Image source={getImage("instagram")} style={styles.socialIcon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              handleSocialPress("https://www.youtube.com/@GlobalTelangana")
            }
          >
            <Image source={getImage("youtube")} style={styles.socialIcon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleSocialPress("https://x.com/globaltelangana")}
          >
            <Image source={getImage("x")} style={styles.socialIcon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              handleSocialPress("https://www.facebook.com/GlobalTelangana/")
            }
          >
            <Image source={getImage("facebook")} style={styles.socialIcon} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ height: verticalScale(60) }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
  },

  // 🔹 TOP RECTANGULAR CONTAINER — fills full width
  topContainer: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: horizontalScale(20),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(25),
    marginBottom: verticalScale(10),
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: verticalScale(-10),
  },
  logo: {
    width: horizontalScale(380),
    height: verticalScale(150),
  },

  menuSection: {
    marginTop: verticalScale(5),
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: verticalScale(10),
  },
  menuText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#000",
  },

  // 👇 Updated Icon
  dropdownIcon: {
    width: horizontalScale(20),
    height: verticalScale(20),
    resizeMode: "contain",
    tintColor: "#555", // optional for consistent color tone
  },

  dividerLine: {
    height: 1,
    backgroundColor: "#D7D7D7",
    marginVertical: verticalScale(8),
    //marginHorizontal: horizontalScale(-20),
    
  },

  contactContainer: {
    paddingVertical: verticalScale(8),
    paddingLeft: horizontalScale(8),
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: verticalScale(3),
  },
  contactIcon: {
    width: horizontalScale(16),
    height: verticalScale(16),
    resizeMode: "contain",
    marginRight: horizontalScale(8),
  },
  contactText: {
    fontSize: moderateScale(13),
    color: "#373737",
  },

  newsletterSection: {
    marginTop: verticalScale(12),
  },
  newsTitle: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#333",
    marginBottom: verticalScale(10),
  },
  newsForm: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D7D7D7",
    borderRadius: moderateScale(25),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(8),
    fontSize: moderateScale(14),
    backgroundColor: "#fff",
  },
  sendButton: {
    backgroundColor: Colors.red500 || "#EA2934",
    borderRadius: moderateScale(25),
    paddingHorizontal: horizontalScale(18),
    paddingVertical: verticalScale(8),
    marginLeft: horizontalScale(8),
  },
  sendText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(14),
  },

  // 🌐 Bottom rectangular section
  bottomContainer: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(25),
  },
  followText: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: verticalScale(12),
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    flexWrap: "wrap",
    rowGap: verticalScale(10),
  },
  socialIcon: {
    width: horizontalScale(35),
    height: verticalScale(35),
    resizeMode: "contain",
  },
});
