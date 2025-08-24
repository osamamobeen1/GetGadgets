import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import moment from "moment";
import displayINRCurrency from "../helpers/displayCurrency";

const OrderPage = () => {
  const [data, setData] = useState([]);

  const fetchOrderDetails = async () => {
    try {
      const response = await fetch(SummaryApi.getOrder.url, {
        method: SummaryApi.getOrder.method,
        credentials: "include",
      });

      const responseData = await response.json();
      setData(responseData.data || []);
      console.log("order list", responseData);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      {!data.length ? (
        <p className="text-gray-500 text-lg text-center mt-10">
          No orders available
        </p>
      ) : (
        <div className="space-y-8">
          {data.map((item, index) => (
            <div
              key={item.userId + index}
              className="border border-gray-200 rounded-2xl shadow-sm p-5 bg-white"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-600">
                  Ordered on{" "}
                  <span className="font-medium">
                    {moment(item.createdAt).format("LL")}
                  </span>
                </p>
                <p className="text-sm text-gray-500">
                  Order ID:{" "}
                  <span className="font-semibold text-gray-700">
                    {item._id}
                  </span>
                </p>
              </div>

              {/* Products */}
              <div className="space-y-4">
                {item?.productDetails.map((product, pIndex) => (
                  <div
                    key={product.productId + pIndex}
                    className="flex items-center gap-4 border rounded-lg p-3 hover:shadow-md transition bg-slate-50"
                  >
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-24 h-24 object-contain bg-white rounded-md p-2"
                    />
                    <div className="flex flex-col flex-1">
                      <h2 className="font-semibold text-lg text-gray-800 truncate">
                        {product.name}
                      </h2>
                      <div className="flex gap-6 mt-2 text-sm">
                        <span className="text-red-500 font-medium text-base">
                          {displayINRCurrency(product.price)}
                        </span>
                        <span className="text-gray-600">
                          Quantity: {product.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment + Shipping */}
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-gray-50 p-4 rounded-xl border">
                  <h3 className="font-medium text-lg mb-2">Payment Details</h3>
                  <p className="text-gray-600">
                    Method:{" "}
                    <span className="font-medium capitalize">
                      {item.paymentDetails.payment_method_type[0]}
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Status:{" "}
                    <span
                      className={`font-semibold ${
                        item.paymentDetails.payment_status === "paid"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {item.paymentDetails.payment_status}
                    </span>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border">
                  <h3 className="font-medium text-lg mb-2">Shipping Details</h3>
                  {item.shipping_options.map((shipping, sIndex) => (
                    <p key={sIndex} className="text-gray-600">
                      Shipping Amount:{" "}
                      <span className="font-medium">
                        {displayINRCurrency(shipping.shipping_amount)}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="mt-6 text-right">
                <p className="text-lg font-semibold">
                  Total:{" "}
                  <span className="text-xl text-green-600">
                    {displayINRCurrency(item.totalAmount)}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
