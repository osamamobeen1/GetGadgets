// Define a function called scrollTop
// This function scrolls the webpage back to the very top
const scrollTop = () => {

    // window.scrollTo() is a built-in browser method
    // 'top: 0' means scroll to the very top of the page (0 pixels from the top)
    // 'behavior: smooth' makes the scrolling animation smooth instead of jumping instantly
    window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
    })
}

// Export the scrollTop function so it can be imported and used in other files
export default scrollTop
