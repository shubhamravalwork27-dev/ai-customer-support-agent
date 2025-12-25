# E-Commerce Customer Support Chat Setup

## Overview
This is a simple customer support chat interface that integrates directly with Dify AI. The frontend handles the UI and API communication, while all business logic is managed by Dify workflows.

## Configuration

### 1. Get Your Dify API Key

1. Log in to your [Dify account](https://dify.ai/)
2. Navigate to your application dashboard
3. Go to **API Access** or **Settings**
4. Copy your API key

### 2. Configure Environment Variables

Create a `.env` file in the project root directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your Dify credentials:

```env
VITE_DIFY_API_KEY=your_dify_api_key_here
VITE_DIFY_API_URL=https://api.dify.ai/v1
```

**Important Notes:**
- Replace `your_dify_api_key_here` with your actual Dify API key
- If you're using a self-hosted Dify instance, update `VITE_DIFY_API_URL` with your custom endpoint
- For Dify Cloud users, use the default URL: `https://api.dify.ai/v1`

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Project Structure

```
.
├── index.html          # Main HTML structure
├── style.css          # All styling (chat UI, animations, responsive design)
├── script.js          # Chat logic and Dify API integration
├── .env               # Environment variables (create this from .env.example)
└── .env.example       # Template for environment variables
```

## Features

- Clean, modern chat interface similar to ChatGPT
- Real-time message exchange with Dify AI
- Conversation persistence (conversation_id is maintained)
- Loading indicators and error handling
- Fully responsive design (mobile and desktop)
- Auto-resizing text input
- Smooth animations and transitions

## Integration Details

### API Request Format

The application sends POST requests to the Dify chat API:

```javascript
POST {DIFY_API_URL}/chat-messages

Headers:
  Authorization: Bearer {DIFY_API_KEY}
  Content-Type: application/json

Body:
{
  "inputs": {},
  "query": "user message",
  "response_mode": "blocking",
  "user": "customer-support-user",
  "conversation_id": "..." // optional, for conversation continuity
}
```

### Response Handling

The AI response is extracted from the `answer` field in the API response and displayed in the chat interface.

## Security Notes

- Never commit your `.env` file to version control
- The `.env` file is already listed in `.gitignore`
- API keys are only used client-side in this demo
- For production, consider implementing a backend proxy to protect your API key

## Troubleshooting

### "Dify API key is not configured" Error
- Make sure you've created a `.env` file in the project root
- Verify the API key is correctly set as `VITE_DIFY_API_KEY`
- Restart the development server after creating/modifying `.env`

### API Request Failures
- Verify your API key is valid and active
- Check that the API URL is correct for your Dify instance
- Ensure your Dify application is properly configured
- Check browser console for detailed error messages

### No Response from AI
- Verify your Dify workflow is properly configured
- Check that your Dify application has the correct permissions
- Review Dify logs for any processing errors

## Customization

### Styling
All styles are in `style.css`. Key CSS variables in `:root` can be modified:
- `--primary-color`: Main theme color (buttons, header)
- `--user-message-bg`: User message bubble color
- `--ai-message-bg`: AI message bubble color

### API Configuration
Modify `script.js` to customize:
- Request body structure
- Response parsing logic
- User identifier
- Error handling behavior
