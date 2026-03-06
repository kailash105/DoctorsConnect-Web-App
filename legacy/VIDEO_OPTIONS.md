# Video Options for Healthcare Background

## Current Setup

The website is now configured to use a free stock video from Pexels that matches your requirements:
- Soft cinematic shots of healthcare professionals
- Calm, peaceful environment
- Natural daylight
- Minimalist medical aesthetic

## Video Sources

### Option 1: Pexels (Currently Active)
The video is loaded directly from Pexels CDN. This is free and royalty-free.

**If you want to change to a different Pexels video:**

1. Visit: https://www.pexels.com/videos/
2. Search for: "healthcare professionals hospital"
3. Click on a video you like
4. Click "Download" or right-click → "Copy video URL"
5. Replace the `src` in `index.html` line 35

### Option 2: Download and Use Local Video

1. **Download a video from these free sources:**
   - **Pexels**: https://www.pexels.com/videos/healthcare-professionals-1234567/
   - **Pixabay**: https://pixabay.com/videos/search/medical%20professionals/
   - **Coverr**: https://coverr.co/tags/medical

2. **Save it as**: `videos/healthcare-video.mp4`

3. **The code will automatically use the local file if available**

### Option 3: Use Your Own Video

If you have an AI-generated video or your own footage:

1. **Place your video** in the `videos/` folder
2. **Name it**: `healthcare-video.mp4`
3. **Ensure it matches these specs:**
   - Format: MP4 (H.264)
   - Resolution: 1920x1080 or higher
   - Duration: 10-30 seconds (will loop)
   - File size: Under 10MB recommended

4. **Remove or comment out** the Pexels source line in `index.html` if you only want local video

## Video Description Match

Your requested video should have:
- ✅ Soft cinematic shots
- ✅ Healthcare professionals in hospital
- ✅ Nurse smiling gently
- ✅ Doctor reviewing charts on tablet
- ✅ Natural daylight
- ✅ Calm pace
- ✅ Peaceful environment
- ✅ Minimalist medical aesthetic

## Recommended Video Search Terms

When searching for videos, try:
- "healthcare professionals hospital cinematic"
- "nurse doctor hospital calm"
- "medical professionals soft lighting"
- "hospital minimalist aesthetic"
- "peaceful medical environment"

## Technical Details

The video is configured to:
- Autoplay (muted, required for autoplay)
- Loop continuously
- Cover the entire background
- Fade in smoothly when loaded
- Fall back to animated gradient if unavailable

## Performance

- The Pexels CDN video loads quickly
- Local videos are faster but require download
- Video is optimized for web playback
- Gradient background ensures smooth experience even if video loads slowly



