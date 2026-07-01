import { Link, useNavigate } from 'react-router'

export default function Checkout({ cart, setCart }) {

    const navigate = useNavigate()

    const total = cart.reduce((sum, item) => sum + item.price, 0)

    const handlePlaceOrder = () => {
        setCart([]);
        navigate('/tracking');
    }

    return (
        <div className="max-w-2xl mx-auto bg-base-100 p-6 rounded-box shadow-sm">

            <div className="flex items-center mb-6">
                <button onClick={() => navigate('/')} className="btn btn-ghost btn-sm mr-4">
                    ← Back to Menu
                </button>
                <h2 className="text-2xl font-bold">Your Order</h2>
            </div>

            {cart.length === 0 ? (
                <p className="text-base-content/70">Your cart is empty.</p>
            ) : (
                <div>
                    {cart.length === 0 ? (
                        <p className="text-base-content/70">Your cart is empty.</p>
                    ) : (
                        <div>
                            <div className="divide-y divide-base-200 mb-6">
                                {cart.map((item, index) => (
                                    <div key={index} className="py-4 flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="avatar">
                                                <div className="w-12 h-12 rounded">
                                                    <img src={item.image} alt={item.name} />
                                                </div>
                                            </div>
                                            <span className="font-medium">{item.name}</span>
                                        </div>
                                        <span className="font-bold">${item.price.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center text-xl font-bold mb-8 p-4 bg-base-200 rounded-lg">
                                <span>Total:</span>
                                <span className="text-primary">${total.toFixed(2)}</span>
                            </div>

                            <button onClick={handlePlaceOrder} className="btn btn-primary w-full btn-lg">
                                Place Order
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}