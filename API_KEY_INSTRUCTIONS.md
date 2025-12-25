# Where to Place Your Dify API Key

## Quick Setup

1. **Create a `.env` file** in the project root directory (same folder as `package.json`)

2. **Add your Dify API credentials** to the `.env` file:

```env
VITE_DIFY_API_KEY=your_dify_api_key_here
VITE_DIFY_API_URL=https://api.dify.ai/v1
```

3. **Replace `your_dify_api_key_here`** with your actual Dify API key

4. **Restart the development server** if it's already running

## Getting Your Dify API Key

1. Go to [https://dify.ai/](https://dify.ai/) and log in
2. Navigate to your application
3. Find the **API Access** or **Settings** section
4. Copy your API key

## Important Notes

- The `.env` file is ignored by git (listed in `.gitignore`)
- Environment variables in Vite must be prefixed with `VITE_`
- Never share or commit your API key
- If using self-hosted Dify, update the `VITE_DIFY_API_URL` accordingly

## Example `.env` file

```env
# Replace with your actual API key
VITE_DIFY_API_KEY=app-1234567890abcdef

# For Dify Cloud (default)
VITE_DIFY_API_URL=https://api.dify.ai/v1

# For self-hosted Dify
# VITE_DIFY_API_URL=https://your-dify-instance.com/v1
```

## Troubleshooting

If you see the error "Dify API key is not configured":
- Verify the `.env` file exists in the project root
- Check that the variable name is exactly `VITE_DIFY_API_KEY`
- Restart the development server after creating/editing `.env`
- Make sure there are no spaces around the `=` sign
