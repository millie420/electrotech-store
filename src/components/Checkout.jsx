
import { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'

function Checkout({
  cart,
  cartTotal,
  orderPlaced,
  onBack,
  onOrderPlaced,
  onContinueShopping,
}) {
  const [paymentMethod, setPaymentMethod] = useState('mpesa')

  const inputClass =
    'w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100'

  return (
    <div className="fixed inset-0 z-[105] bg-slate-50 overflow-y-auto">

      {/* Checkout Header */}
      <div className="bg-white border-b px-5 md:px-10 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 font-semibold text-slate-700 hover:text-blue-600"
          >
            <ArrowLeft size={22} />
            Back to Store
          </button>

          <h2 className="text-xl font-bold text-slate-900">
            Secure Checkout
          </h2>

        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-10">

        {orderPlaced ? (

          <div className="bg-white rounded-2xl shadow-sm p-10 text-center max-w-xl mx-auto">

            <CheckCircle2
              size={65}
              className="text-green-600 mx-auto mb-5"
            />

            <h1 className="text-3xl font-bold text-slate-900">
              Order Received!
            </h1>

            <p className="text-slate-500 mt-4">
              Thank you for choosing ElectroTech Store.
              Your demo order has been recorded.
              No M-Pesa payment has been processed.
            </p>

            <button
              type="button"
              onClick={onContinueShopping}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Complete Your Order
            </h1>

            <p className="text-slate-500 mt-2">
              Enter your delivery and payment details below.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                onOrderPlaced()
              }}
              className="grid lg:grid-cols-3 gap-8 mt-8"
            >

              {/* Customer Information */}
              <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl shadow-sm">

                <h2 className="text-xl font-bold mb-6">
                  Customer Information
                </h2>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 0712345678"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Enter your email address"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Delivery Location
                    </label>

                    <textarea
                      name="deliveryLocation"
                      required
                      rows="3"
                      placeholder="Enter your town, estate, building and delivery address"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Additional Instructions (Optional)
                    </label>

                    <textarea
                      name="instructions"
                      rows="2"
                      placeholder="Any special delivery instructions?"
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Payment Methods */}
                <div className="border-t mt-8 pt-7">

                  <h2 className="text-xl font-bold mb-4">
                    Payment Method
                  </h2>

                  {/* M-Pesa */}
                  <label className="flex items-start gap-3 border border-blue-300 bg-blue-50 rounded-xl p-4 cursor-pointer">

                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mpesa"
                      checked={paymentMethod === 'mpesa'}
                      onChange={() => setPaymentMethod('mpesa')}
                      className="mt-1 accent-blue-600"
                    />

                    <span>
                      <span className="block font-bold text-slate-900">
                        M-Pesa
                      </span>

                      <span className="block text-sm text-slate-600 mt-1">
                        Pay using your Safaricom M-Pesa number.
                      </span>
                    </span>

                  </label>

                  {/* Cash on Delivery */}
                  <label className="flex items-start gap-3 border border-slate-200 rounded-xl p-4 mt-3 cursor-pointer">

                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                      className="mt-1 accent-blue-600"
                    />

                    <span>
                      <span className="block font-bold text-slate-900">
                        Cash on Delivery
                      </span>

                      <span className="block text-sm text-slate-600 mt-1">
                        Pay when your order is delivered.
                      </span>
                    </span>

                  </label>

                  {/* M-Pesa Phone Number */}
                  {paymentMethod === 'mpesa' && (

                    <div className="mt-5">

                      <label className="block text-sm font-semibold mb-2">
                        M-Pesa Phone Number
                      </label>

                      <input
                        type="tel"
                        name="mpesaPhone"
                        required
                        placeholder="e.g. 0712345678"
                        className={inputClass}
                      />

                      <p className="text-xs text-slate-500 mt-2">
                        Enter the Safaricom number you want to use for payment.
                      </p>

                    </div>

                  )}

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-5">

                    <p className="text-sm text-amber-800">
                      Demo checkout: M-Pesa is selectable,
                      but STK Push is not connected yet.
                      This form will not charge a customer.
                    </p>

                  </div>

                </div>

              </div>

              {/* Order Summary */}
              <div className="bg-white p-6 rounded-2xl shadow-sm h-fit">

                <h2 className="text-xl font-bold mb-6">
                  Your Order
                </h2>

                <div className="space-y-4">

                  {cart.map((item) => (

                    <div
                      key={item.id}
                      className="flex justify-between gap-3 border-b pb-4"
                    >

                      <div>
                        <p className="font-semibold text-slate-800">
                          {item.name}
                        </p>

                        <p className="text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold whitespace-nowrap">
                        KSh {(item.price * item.quantity).toLocaleString('en-KE')}
                      </p>

                    </div>

                  ))}

                </div>

                <div className="border-t mt-6 pt-5 flex justify-between text-lg font-bold">

                  <span>Total</span>

                  <span className="text-blue-700">
                    KSh {cartTotal.toLocaleString('en-KE')}
                  </span>

                </div>

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full mt-7 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white py-4 rounded-lg font-bold transition"
                >
                  Place Order
                </button>

                <p className="text-xs text-slate-500 text-center mt-4">
                  Your order details will be reviewed before payment.
                </p>

              </div>

            </form>

          </>

        )}

      </div>

    </div>
  )
}

export default Checkout
