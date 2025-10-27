import { createContext, useContext, useState, useEffect } from 'react'

const ProductContext = createContext()

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState([0, 1000])

  // Sample product data
  const sampleProducts = [
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      price: 99.99,
      originalPrice: 129.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
      rating: 4.5,
      reviews: 128,
      inStock: true,
      features: ['Noise Cancellation', '30h Battery', 'Wireless Charging', 'Premium Sound']
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      price: 199.99,
      originalPrice: 249.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      description: 'Advanced fitness tracking with heart rate monitor, GPS, and water resistance.',
      rating: 4.7,
      reviews: 89,
      inStock: true,
      features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day Battery']
    },
    {
      id: 3,
      name: 'Organic Cotton T-Shirt',
      price: 29.99,
      originalPrice: 39.99,
      category: 'clothing',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
      description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
      rating: 4.3,
      reviews: 256,
      inStock: true,
      features: ['100% Organic Cotton', 'Machine Washable', 'Multiple Colors', 'Sustainable']
    },
    {
      id: 4,
      name: 'Premium Coffee Beans',
      price: 24.99,
      originalPrice: 34.99,
      category: 'food',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop',
      description: 'Single-origin coffee beans from Ethiopia with rich, complex flavors.',
      rating: 4.8,
      reviews: 67,
      inStock: true,
      features: ['Single Origin', 'Medium Roast', 'Fair Trade', 'Fresh Roasted']
    },
    {
      id: 5,
      name: 'Minimalist Desk Lamp',
      price: 79.99,
      originalPrice: 99.99,
      category: 'home',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
      description: 'Sleek and adjustable LED desk lamp with touch control and USB charging port.',
      rating: 4.4,
      reviews: 142,
      inStock: true,
      features: ['LED Technology', 'Touch Control', 'USB Charging', 'Adjustable Brightness']
    },
    {
      id: 6,
      name: 'Yoga Mat Pro',
      price: 49.99,
      originalPrice: 69.99,
      category: 'sports',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop',
      description: 'Non-slip yoga mat with excellent grip and cushioning for all yoga practices.',
      rating: 4.6,
      reviews: 203,
      inStock: true,
      features: ['Non-Slip Surface', 'Eco-Friendly', 'Extra Thick', 'Carrying Strap']
    },
    {
      id: 7,
      name: 'Wireless Charging Pad',
      price: 39.99,
      originalPrice: 59.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop',
      description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
      rating: 4.2,
      reviews: 91,
      inStock: true,
      features: ['Fast Charging', 'Qi Compatible', 'LED Indicator', 'Slim Design']
    },
    {
      id: 8,
      name: 'Leather Wallet',
      price: 89.99,
      originalPrice: 119.99,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
      description: 'Genuine leather wallet with RFID blocking technology and multiple card slots.',
      rating: 4.5,
      reviews: 78,
      inStock: true,
      features: ['Genuine Leather', 'RFID Blocking', 'Multiple Slots', 'Handcrafted']
    }
  ]

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setProducts(sampleProducts)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const categories = [
    'all',
    'electronics',
    'clothing',
    'food',
    'home',
    'sports',
    'accessories'
  ]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    
    return matchesSearch && matchesCategory && matchesPrice
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })

  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id))
  }

  const getProductsByCategory = (category) => {
    return products.filter(product => product.category === category)
  }

  const getFeaturedProducts = () => {
    return products.filter(product => product.rating >= 4.5).slice(0, 4)
  }

  const getOnSaleProducts = () => {
    return products.filter(product => product.originalPrice > product.price).slice(0, 4)
  }

  const value = {
    products: filteredProducts,
    allProducts: products,
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    categories,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    getOnSaleProducts
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}
