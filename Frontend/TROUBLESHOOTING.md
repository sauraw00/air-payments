# Troubleshooting Guide

## Connection Refused Error (ERR_CONNECTION_REFUSED)

If you're seeing this error in the console:
```
Error fetching transactions: AxiosError
Failed to load resource: net::ERR_CONNECTION_REFUSED
```

This means the frontend cannot connect to your API server.

---

## Quick Fixes

### 1. **Check if API Server is Running**

Make sure your backend API server is running on the expected port.

**Default:** `http://localhost:5001/api`

**To check:**
- Open your browser and go to: `http://localhost:5001/api/transaction`
- Or use curl: `curl http://localhost:5001/api/transaction`

If you get a connection error, your server is not running.

---

### 2. **Set Environment Variables**

Create a `.env` file in the root of your project:

```env
VITE_API_BASE_URL=http://localhost:5001/api
VITE_API_TIMEOUT=10000
```

**Important:** 
- Restart your Vite dev server after creating/updating `.env` file
- Vite only reads environment variables that start with `VITE_`

---

### 3. **Check API URL Configuration**

The error message will show the API URL being used. Verify it matches your server:

- If your API is on a different port, update `VITE_API_BASE_URL`
- If your API is on a different host, update `VITE_API_BASE_URL`
- Example: `VITE_API_BASE_URL=http://192.168.1.7:5001/api`

---

### 4. **CORS Issues**

If your API server is on a different origin (different protocol, domain, or port), you may need to configure CORS on your backend.

**Backend should allow:**
```javascript
// Example Express.js CORS configuration
app.use(cors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
}));
```

---

### 5. **Firewall/Network Issues**

- Check if your firewall is blocking the connection
- If using a different machine, ensure both are on the same network
- Try accessing the API URL directly in your browser

---

### 6. **Token Authentication**

If your API requires authentication:

1. **Set the token in localStorage:**
   ```javascript
   // In browser console or your auth flow
   localStorage.setItem('token', 'your-jwt-token-here');
   ```

2. **Check if token is being sent:**
   - Open browser DevTools → Network tab
   - Look for the API request
   - Check if `Authorization: Bearer <token>` header is present

---

## Testing Without API Server

If you want to test the UI without the API server, you can temporarily use mock data:

1. **Option 1: Modify the API service** (temporary, for development only)
   - Comment out the API call
   - Return mock data instead

2. **Option 2: Use a mock API server**
   - Use tools like JSON Server or Mock Service Worker (MSW)

---

## Common Issues

### Issue: "Cannot connect to the server"
**Solution:** Start your API server or update the API URL in `.env`

### Issue: "Network error"
**Solution:** Check your internet connection and firewall settings

### Issue: "401 Unauthorized"
**Solution:** Set a valid JWT token in localStorage:
```javascript
localStorage.setItem('token', 'your-token');
```

### Issue: "404 Not Found"
**Solution:** Check if the API endpoint path is correct (should be `/transaction` or `/settlement`)

---

## Debugging Steps

1. **Check the console error message** - It now shows the API URL being used
2. **Check Network tab** in browser DevTools to see the actual request
3. **Verify API server logs** to see if requests are reaching the server
4. **Test API directly** using Postman or curl
5. **Check environment variables** are loaded correctly:
   ```javascript
   console.log(import.meta.env.VITE_API_BASE_URL);
   ```

---

## Still Having Issues?

1. Verify your API server is running and accessible
2. Check the API URL in the error message matches your server
3. Ensure CORS is configured on your backend
4. Verify the token is set in localStorage (if required)
5. Check browser console for more detailed error messages

---

**The improved error messages will now show you exactly what's wrong!** 🎯
