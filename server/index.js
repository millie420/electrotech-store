
import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const CALLBACK_URL = process.env.MPESA_CALLBACK_URL;

app.get("/", (req, res) => {
  res.send("ElectroTech Store M-Pesa server is running!");
});

// Generate M-Pesa access token
async function getAccessToken() {
  const credentials = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");

  const response = await axios.get(
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
    {
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    }
  );

  return response.data.access_token;
}

// Request M-Pesa STK Push
app.post("/api/mpesa/stkpush", async (req, res) => {
  try {
    const { phone, amount } = req.body;

    if (!phone || !amount || Number(amount) < 1) {
      return res.status(400).json({
        message: "Enter a valid phone number and amount.",
      });
    }

    if (!CALLBACK_URL) {
      return res.status(500).json({
        message: "M-Pesa callback URL has not been configured.",
      });
    }

    const accessToken = await getAccessToken();

    const timestamp = new Date()
      .toISOString()
      .replace(/[-T:.Z]/g, "")
      .slice(0, 14);

    const shortcode = process.env.MPESA_SHORTCODE;
    const passkey = process.env.MPESA_PASSKEY;

    const password = Buffer.from(
      `${shortcode}${passkey}${timestamp}`
    ).toString("base64");

    const response = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: Math.round(Number(amount)),
        PartyA: phone,
        PartyB: shortcode,
        PhoneNumber: phone,
        CallBackURL: CALLBACK_URL,
        AccountReference: "ElectroTech",
        TransactionDesc: "ElectroTech Store payment",
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(
      "STK Push error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      message: "Could not initiate M-Pesa payment.",
      details: error.response?.data || error.message,
    });
  }
});

// Receive payment results from Safaricom
app.post("/api/mpesa/callback", (req, res) => {
  const callback = req.body?.Body?.stkCallback;

  if (!callback) {
    console.log("Invalid M-Pesa callback received");

    return res.status(400).json({
      message: "Invalid callback data",
    });
  }

  console.log("M-Pesa callback received:");
  console.log("Checkout ID:", callback.CheckoutRequestID);
  console.log("Result Code:", callback.ResultCode);
  console.log("Result Description:", callback.ResultDesc);

  if (Number(callback.ResultCode) === 0) {
    console.log("Payment successful");
  } else {
    console.log("Payment failed or cancelled");
  }

  res.json({
    ResultCode: 0,
    ResultDesc: "Callback received successfully",
  });
});
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
