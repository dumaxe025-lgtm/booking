// /api/book-appointment.js

/**
 * Vercel Serverless Function to handle appointment booking submissions.
 * This code must be saved as /api/book-appointment.js in your Vercel project.
 * 
 * IMPORTANT: This only contains the CORS/HTTP structure. 
 * You MUST replace the placeholder logic with actual Shopify API calls.
 */

// Function to set all required CORS headers
const setCORSHeaders = (response) => {
    // !!! SECURITY WARNING: For production, replace '*' with your Shopify domain (e.g., 'https://dumaxe.myshopify.com')
    response.setHeader('Access-Control-Allow-Origin', '*'); 
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'); // Include Content-Type
    response.setHeader('Access-Control-Max-Age', 86400); // Cache preflight for 24 hours
};

export default async (req, res) => {
    
    setCORSHeaders(res); // Apply headers to all responses
    
    // ----------------------------------------------------
    // 1. Handle the OPTIONS Preflight Request (FIXES CORS/REDIRECT/404 issues)
    // ----------------------------------------------------
    if (req.method === 'OPTIONS') {
        // Send a successful 204 response for the preflight check
        res.status(204).end(); 
        return;
    }

    // ----------------------------------------------------
    // 2. Handle the POST Submission Request
    // ----------------------------------------------------
    if (req.method === 'POST') {
        try {
            const bookingData = req.body;
            console.log('Received booking data:', bookingData);
            
            // Basic validation
            if (!bookingData.date || !bookingData.email) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Missing required fields: date or email.' 
                });
            }

            // =======================================================
            // !!! IMPLEMENT YOUR SHOPIFY API LOGIC HERE !!!
            // =======================================================
            // 
            // Replace the following mock logic with your actual code to:
            // 1. Check for real-time availability (optional)
            // 2. Call the Shopify Admin GraphQL or REST API to create the 'appointment_booking' Metaobject.
            // 
            // Example data for Shopify:
            // const metaobjectType = 'appointment_booking';
            // const fields = Object.keys(bookingData).map(key => ({ key, value: bookingData[key] }));
            // const shopifyCreateMutation = `mutation { metaobjectCreate(...) }`;
            
            // --- MOCK LOGIC (For testing the connection) ---
            const mockMetaobjectId = `gid://shopify/Metaobject/${Math.floor(Math.random() * 1000000)}`;
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call delay
            // --- END MOCK LOGIC ---
            
            // Send a successful response back to the client
            return res.status(200).json({
                success: true,
                message: 'Appointment booked successfully.',
                metaobject_id: mockMetaobjectId // Use the actual ID from Shopify's response
            });

        } catch (error) {
            console.error('Vercel Backend Error:', error);
            // Return a server error response
            return res.status(500).json({
                success: false,
                message: 'Internal server error during booking process.',
                details: error.message
            });
        }
    }

    // ----------------------------------------------------
    // 3. Handle Unexpected Methods (e.g., GET, PUT, DELETE)
    // ----------------------------------------------------
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
};