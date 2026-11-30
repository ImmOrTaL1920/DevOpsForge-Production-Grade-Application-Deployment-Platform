import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { orderService } from '../services';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/helpers';
import Loader from '../components/Loader';

const OrderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await orderService.getById(id);
        setOrder(data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load order details'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
        <p className="text-gray-500 mb-6">
          {error || 'Unable to find this order.'}
        </p>

        <button
          onClick={() => navigate('/')}
          className="btn-primary px-6 py-3"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const status = order.status || (order.isPaid ? 'Processing' : 'Pending');

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <p className="text-sm text-gray-500 mb-2">
          Order #{order._id}
        </p>

        <h1 className="text-4xl font-bold">
          Order Details
        </h1>

        <div className="mt-4 flex flex-wrap gap-3">
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              order.isPaid
                ? 'bg-green-100 text-green-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}
          >
            {order.isPaid ? 'Paid' : 'Payment Pending'}
          </span>

          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
            {status}
          </span>

          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              order.isDelivered
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {order.isDelivered ? 'Delivered' : 'Not Delivered'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">
              Shipping Information
            </h2>

            <div className="text-gray-600 dark:text-gray-300 space-y-1">
              <p>{order.shippingAddress.address}</p>
              <p>
                {order.shippingAddress.city},{' '}
                {order.shippingAddress.postalCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">
              Payment Method
            </h2>

            <p className="text-gray-600 dark:text-gray-300">
              {order.paymentMethod}
            </p>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6">
              Order Items
            </h2>

            <div className="space-y-5">
              {order.orderItems.map((item) => (
                <div
                  key={item._id || item.product}
                  className="flex items-center gap-4 border-b border-gray-200 dark:border-gray-700 pb-5 last:border-b-0 last:pb-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded-lg bg-gray-100 dark:bg-gray-800"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <div className="font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="card p-6 sticky top-6">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{formatPrice(order.itemsPrice)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{formatPrice(order.shippingPrice)}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(order.taxPrice)}</span>
              </div>

              <hr className="border-gray-300 dark:border-gray-600" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>{formatPrice(order.totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/')}
              className="btn-primary w-full mt-6 py-3"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
