const axios = require('axios');

let products = [
  { id: 1, name: 'Laptop', price: 999.99, quantity: 10 },
  { id: 2, name: 'Smartphone', price: 599.99, quantity: 25 },
  { id: 3, name: 'Headphones', price: 149.99, quantity: 50 }
];

let nextId = 4;

const productController = {
  getAllProducts: async (req, res) => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
      
      res.status(200).json({
        success: true,
        message: 'Products retrieved successfully',
        externalData: {
          source: 'jsonplaceholder.typicode.com',
          title: response.data.title
        },
        count: products.length,
        data: products
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching external data',
        data: products
      });
    }
  },

  getProductById: (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with id ${id} not found`
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Product retrieved successfully',
      data: product
    });
  },

  createProduct: (req, res) => {
    const { name, price, quantity } = req.body;
    
    if (!name || !price || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, price, and quantity'
      });
    }
    
    const newProduct = {
      id: nextId++,
      name,
      price: parseFloat(price),
      quantity: parseInt(quantity)
    };
    
    products.push(newProduct);
    
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: newProduct
    });
  },

  updateProduct: (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, quantity } = req.body;
    
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Product with id ${id} not found`
      });
    }
    
    const updatedProduct = {
      ...products[productIndex],
      name: name || products[productIndex].name,
      price: price ? parseFloat(price) : products[productIndex].price,
      quantity: quantity ? parseInt(quantity) : products[productIndex].quantity
    };
    
    products[productIndex] = updatedProduct;
    
    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });
  },

  deleteProduct: (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Product with id ${id} not found`
      });
    }
    
    const deletedProduct = products.splice(productIndex, 1)[0];
    
    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: deletedProduct
    });
  },

  fetchExternalData: async (req, res) => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      
      res.status(200).json({
        success: true,
        message: 'External data fetched successfully using Axios',
        source: 'https://jsonplaceholder.typicode.com/users',
        count: response.data.length,
        data: response.data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching external data',
        error: error.message
      });
    }
  }
};

module.exports = productController;
