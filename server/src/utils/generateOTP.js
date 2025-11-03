export const generateOTP = () => {
  console.log("🔢 Generating OTP");
  return Math.floor(1000 + Math.random() * 9000).toString();
};
