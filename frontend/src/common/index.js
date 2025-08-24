

// Base URL of the backend server (change when deploying to production)
const backendDomin = "http://localhost:8080"

// SummaryApi: Collection of all API endpoints and HTTP methods used in the app
const SummaryApi = {
    
    // ${backendDomin} means you dont have to write compleet address every time you just simply ${backendDomin} use this and it will conect to you backend 
    // and if you chang the server/ your backend thenn you just have to change the one single address insted of changing the whole code.
    
    
    // User signup endpoint
    signUP : {
        url : `${backendDomin}/api/signup`, // API URL for user registration
        method : "post"                     // HTTP method: POST (sending data to server)
    },

// GET , Purpose → Used to get (fetch) data from the server. Example → “Hey server, give me all the products.”
// POST , Purpose → Used to send data to the server (often to create or update something). Example → “Hey server, here’s my signup form details — please create my account.”



    // User login endpoint
    signIn : {
        url : `${backendDomin}/api/signin`, // API URL for user login
        method : "post"
    },
     // User forget password endpoint
    forgotPassword : {
        url : `${backendDomin}/api/forget-password`, // 
        method : "post"
    },
     // User reset password endpoint
    resetPassword : {
        url : `${backendDomin}/api/reset-password`,  
        method : "post"
    },


    // Get details of the currently logged-in user
    current_user : {
        url : `${backendDomin}/api/user-details`,
        method : "get"                      // HTTP method: GET (fetching data)
    },

    // Logout the current user
    logout_user : {
        url : `${backendDomin}/api/userLogout`,
        method : 'get'
    },

    // Get list of all users (admin functionality)
    allUser : {
        url : `${backendDomin}/api/all-user`,
        method : 'get'
    },

    // Update an existing user's details
    updateUser : {
        url : `${backendDomin}/api/update-user`,
        method : "post"
    },

    // Upload a new product (admin functionality)
    uploadProduct : {
        url : `${backendDomin}/api/upload-product`,
        method : 'post'
    },

    // Get list of all products
    allProduct : {
        url : `${backendDomin}/api/get-product`,
        method : 'get'
    },

    // Update existing product details
    updateProduct : {
        url : `${backendDomin}/api/update-product`,
        method  : 'post'
    },

    // Get products by category
    categoryProduct : {
        url : `${backendDomin}/api/get-categoryProduct`,
        method : 'get'
    },

    // Get products based on a specific category filter
    categoryWiseProduct : {
        url : `${backendDomin}/api/category-product`,
        method : 'post'
    },

    // Get details of a specific product
    productDetails : {
        url : `${backendDomin}/api/product-details`,
        method : 'post'
    },

    // Add a product to the user's cart
    addToCartProduct : {
        url : `${backendDomin}/api/addtocart`,
        method : 'post'
    },

    // Get count of products in the cart
    addToCartProductCount : {
        url : `${backendDomin}/api/countAddToCartProduct`,
        method : 'get'
    },

    // View all products in the user's cart
    addToCartProductView : {
        url : `${backendDomin}/api/view-card-product`,
        method : 'get'
    },

    // Update quantity or details of a product in the cart
    updateCartProduct : {
        url : `${backendDomin}/api/update-cart-product`,
        method : 'post'
    },

    // Remove a product from the cart
    deleteCartProduct : {
        url : `${backendDomin}/api/delete-cart-product`,
        method : 'post'
    },

    // Search for products by keyword
    searchProduct : {
        url : `${backendDomin}/api/search`,
        method : 'get'
    },

    // Filter products by given criteria (price range, category, etc.)
    filterProduct : {
        url : `${backendDomin}/api/filter-product`,
        method : 'post'
    },


   Payment: {
    url: `${backendDomin}/api/checkout`,
    method: 'post'
},



  getOrder : {
        url : `${backendDomin}/api/order-list`,
        method : 'get'
    },










}

// Export the API object for use across the app
export default SummaryApi
