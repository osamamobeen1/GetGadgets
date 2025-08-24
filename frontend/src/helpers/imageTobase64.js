// This function takes an image file and converts it into a Base64 string
// Base64 is just a text version of the image, which can be stored or sent easily
const imageTobase64 = async (image) => {

    // Create a new FileReader object
    // FileReader is a built-in browser tool for reading files on the user's computer
    const reader = new FileReader()

    // Tell the FileReader to read the file as a Data URL
    // Data URL = Base64 text string representing the file's data
    reader.readAsDataURL(image)

    // Wrap FileReader in a Promise so we can use async/await
    // This way, the function waits until the file is completely read before continuing
    const data = await new Promise((resolve, reject) => {

        // If reading succeeds, 'onload' is triggered
        // reader.result will contain the Base64 string
        reader.onload = () => resolve(reader.result)

        // If an error happens while reading the file
        reader.onerror = (error) => reject(error)
    })

    // Return the Base64 string
    return data
}

// Export the function so it can be used in other files
export default imageTobase64
