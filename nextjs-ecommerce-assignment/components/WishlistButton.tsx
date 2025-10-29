'use client';

import { useState } from 'react';

export default function WishlistButton({ productId }: { productId: string }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <button
      onClick={() => setWishlisted(!wishlisted)}
      className={`mt-2 px-4 py-1 rounded ${wishlisted ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
    >
      {wishlisted ? 'Wishlisted ❤️' : 'Add to Wishlist'}
    </button>
  );
}