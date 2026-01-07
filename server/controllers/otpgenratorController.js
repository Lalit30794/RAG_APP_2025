import axios from 'axios';

const OTP_STORE = {}; // temp store OTPs

// Generate 6-digit OTP
const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OTP endpoint
export const sendOtp = async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: "Phone required" });
   
  const otp = generateOtp();

  OTP_STORE[phone] = otp;

  console.log(`Generated OTP for ${phone}: ${otp}`); // For testing, log the OTP

  try {
    // Fast2SMS API request
    await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        route: "otp",                // OTP route
        variables_values: otp,       // OTP value
        numbers: phone,              // Phone number
        // schedule_time can be empty if sending immediately
      },
      {
        headers: {
          authorization: "gUDuAQe2JjvG760Lnct95r4bNlHXwZzFfTmhKREqpIsYx1Pkyd0TDlBGJt2pVSdsoL47aWrxqg5Fvw8j",
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Fast2SMS error:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
}

// Verify OTP endpoint
export const verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;
  if (OTP_STORE[phone] && OTP_STORE[phone] === otp) {
    delete OTP_STORE[phone]; // clear OTP after success
    res.json({ success: true });
  } else {
    res.status(400).json({ error: "Invalid OTP" });
  }
}

