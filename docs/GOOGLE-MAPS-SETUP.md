# Google Maps and Business Profile setup

This project uses Google Maps / Places data. Follow these steps to create the required API key and connect the business profile.

## 1. Create the API key

1. Open the Google Cloud Console credentials page: https://console.cloud.google.com/apis/credentials
2. Make sure the right project (BorderP45) is selected at the top.
3. Click **Create credentials > API key** and copy the key.
4. Enable the APIs used by the project:
   - Places API: https://console.cloud.google.com/apis/library/places-backend.googleapis.com
   - Maps JavaScript API: https://console.cloud.google.com/apis/library/maps.googleapis.com
5. Restrict the key: in the key settings, set an HTTP referrer restriction to your domain and limit the key to only the two APIs above.

## 2. Store the key safely

Never commit the key to this repository. Store it as the `GOOGLE_MAPS_API_KEY` repository secret (Settings > Secrets and variables > Actions) or as an environment variable on your server.

## 3. Billing and payments profile

- Cloud billing account: https://console.cloud.google.com/billing
- Google payments profile: https://pay.google.com
- Attach the billing account to your project so the Maps APIs work beyond the free tier.

## 4. Business Profile (Google Maps listing)

- Manage the listing: https://business.google.com
- Verify the business, then keep hours, address and services up to date so the Maps listing stays accurate.
