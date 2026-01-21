# Storage Setup for Wedding Photos

Before you can upload photos, you need to create a storage bucket in Supabase.

## Steps to Create Storage Bucket:

1. Go to your Supabase project at https://app.supabase.com

2. Click on **Storage** in the left sidebar

3. Click **Create a new bucket**

4. Enter the following details:
   - **Name**: `wedding-photos`
   - **Public bucket**: ✅ **Check this box** (photos need to be publicly accessible)
   - Leave other settings as default

5. Click **Create bucket**

## Setting Up Storage Policies (RLS):

After creating the bucket, you need to set up policies:

1. Click on your `wedding-photos` bucket

2. Go to **Policies** tab

3. Click **New Policy**

### Policy 1: Public Read Access
- **Policy name**: Public read access
- **Allowed operations**: SELECT
- **Policy definition**:
  ```sql
  true
  ```
- This allows anyone to view photos

### Policy 2: Admin Upload Access
- **Policy name**: Admin upload
- **Allowed operations**: INSERT
- **Policy definition**:
  ```sql
  true
  ```
- This allows the API (with service role key) to upload photos

### Policy 3: Admin Delete Access (Optional)
- **Policy name**: Admin delete
- **Allowed operations**: DELETE
- **Policy definition**:
  ```sql
  true
  ```
- This allows deleting photos from admin panel

## Testing the Upload:

1. Go to http://localhost:3000/admin

2. Click the green **"+ Upload Photos"** button

3. Select one or more image files (JPG, PNG, or WebP)

4. Optionally add a caption

5. Click **Upload Photos**

6. You should see a success notification

7. Check your Supabase Storage to verify the upload

## Troubleshooting:

- If upload fails with "Storage not found" error, make sure the bucket name is exactly `wedding-photos`
- If upload fails with permission error, check your RLS policies
- Make sure your `SUPABASE_SERVICE_ROLE_KEY` is correctly set in `.env.local`
