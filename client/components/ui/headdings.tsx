import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { horizontalScale, moderateScale ,verticalScale} from "../../theme/Metrics";

interface titleProps{
    title:string,
    subtitle:string
}

export default function headdings({title, subtitle}:titleProps) {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        paddingLeft: horizontalScale(16),
        paddingTop: verticalScale(16),
        paddingBottom: verticalScale(4),
    },
    title:{
        fontSize: moderateScale(18),
        fontWeight: "800",
        color: "#434343",
        lineHeight: moderateScale(22),
        letterSpacing: 0.2,
        textAlign: "left",
    },
    subtitle:{
        fontSize: moderateScale(14),
        color: "#8E8E8E",
        paddingTop: verticalScale(4),
        lineHeight: moderateScale(18),
        letterSpacing: 0.2,
        textAlign: "left",
    }
})
