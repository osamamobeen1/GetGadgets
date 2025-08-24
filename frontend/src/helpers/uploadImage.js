// Create the upload URL for Cloudinary's image upload API
// process.env.REACT_APP_CLOUD_NAME_CLOUDINARY is your Cloudinary account name stored in environment variables
// This helps keep your account name private instead of hardcoding it into the code
const url = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUD_NAME_CLOUDINARY}/image/upload`

// Define an async function that uploads an image to Cloudinary
// 'async' means the function will work in the background while waiting for a response
const uploadImage = async (image) => {

    // Create a new FormData object (like a package for sending files)
    const formData = new FormData()

    // Add the image file into the FormData package
    // The key "file" is required by Cloudinary's API to know this is the file to upload
    formData.append("file", image)

    // Add the upload preset (this is a setting you create in your Cloudinary dashboard)
    // The preset decides where and how the file will be stored
    formData.append("upload_preset", "mern_product")
    
    // Send the FormData package to Cloudinary using a POST request
    // 'fetch' sends the package to the URL above
    // 'await' pauses here until Cloudinary responds
    const dataResponse = await fetch(url, {
        method: "post", // POST means we're sending data (not just requesting)
        body: formData  // The package with the file and preset
    })

    // Convert the response from Cloudinary into a JavaScript object
    // This will contain details like the uploaded file's URL, public ID, etc.
    return dataResponse.json()
}

// Export the function so other files in your project can use it
export default uploadImage
