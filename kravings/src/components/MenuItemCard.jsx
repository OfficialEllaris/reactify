export default function MenuItemCard({ item, onAddToCart }) {
    return (
        <div className="card bg-base-100 shadow-sm border border-base-200">
            <figure className="aspect-video bg-base-200">
                <img
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title justify-between">
                    {item.name}
                    <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
                </h2>
                <p className="text-sm text-base-content/70">{item.description}</p>
                <div className="card-actions justify-end mt-4">
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={() => onAddToCart(item)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}